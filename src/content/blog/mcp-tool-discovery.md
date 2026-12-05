---
title: "如何設計上百個工具的 MCP？拆解 Stripe、Atlassian 等大廠的架構設計"
subtitle: "用「預加載 + 動態檢索」與讀寫分離，避免大量 Tool Schema 塞爆 context"
description: "MCP server 的工具一多，定義就會吃掉大半 context，model 也更容易選錯。整理 Stripe、Atlassian、GitHub、Cloudflare 只讓少數工具常駐的做法，以及我們的後台 MCP 改用 find → describe → read 之後，預加載 tools 從 613 KB 降到 255 KB。"
datetime: "2026-12-05"
readTime: "5 min"
category: "professional"
tags: ["MCP", "AI Agent", "Tool Search", "Context Engineering"]
ogImage: "/blog-images/mcp-tool-discovery-hero.webp"
---

<Figure src="/blog-images/mcp-tool-discovery-hero.webp" alt="線條插畫，白底配橘色點綴。左邊一個人坐在乾淨的桌前，桌上只放著一把槌子、一支扳手和一把鉗子；右邊是一整面高到看不見頂的抽屜櫃，一個小機器人爬在梯子上，只拉開其中一個橘色抽屜，從裡面拿出扳手" width={2752} height={1536} hero />

[上一篇](/blog/admin-panel-mcp-and-webmcp/)我們討論了 MCP 會不會取代現有的後台，一個後台通常有訂單、商品、會員、財務好幾塊業務，每一塊業務又有查詢、修改和批次操作等等的操作。如果只談「取代」，以目前的狀況來說，後台是很難被 MCP 取代的，但 MCP 還是能夠讓需要操作後台的人，不再覺得後台用起來那麼繁瑣。

<LinkCard href="/blog/admin-panel-mcp-and-webmcp/" />

在初期，因為我們公司所有人都還在探索狀態，所以我們選擇先將許多業務都無條件抽成 MCP 的工具。

之後我們會定期看 Dashboard 追蹤這些工具的使用狀態，再來評估哪些 tools 可能才是應該被留下來的，太少使用的可能就可以被淘汰掉。

當我們將後台的功能轉換成 MCP 的 Tool 時，會很快面臨一個問題：

> Model 需要了解的 Tool Schema 變得越來越大。

因為後台的業務很複雜，MCP Tool 可能會有上百支。這時候當使用者問一個問題時，model 可能沒有辦法很好地處理這些對話，因為它的 context 已經被工具定義塞滿了，就容易選錯工具。

<Figure src="/blog-images/mcp-tool-discovery-context-crowding.webp" alt="示意圖，標題是 model 的 context。框裡排了四列、每列十個代表工具 schema 的小卡片，把 context 幾乎塞滿，只剩最右邊一條窄窄的橘色區塊寫著「你的問題」。下方圖例：小卡片是每支工具的 schema，橘色是真正要處理的對話" width={1447} height={745} />

這篇文章將會探討一個複雜的後台如果做成 MCP 的話，要怎麼設計一個可以讓 MCP 持續擴展的架構，在 Tools 與日俱增的情況下，還能夠避免 MCP 預加載的 context 爆炸，讓工具選擇變得有效率。

所以我先去看了 Stripe、Atlassian、Cloudflare、GitHub 等公司，看他們如何設計 MCP，最後再決定要如何設計我們的 MCP 架構。

---

## 大公司如何設計 MCP 架構

### Stripe 把讀和寫分開

[Stripe 的 MCP server](https://docs.stripe.com/mcp) 用四支 API 工具涵蓋整套 Stripe API：

- `stripe_api_search` 用關鍵字找 API
- `stripe_api_details` 拿某個 API 的參數說明
- `stripe_api_read` 執行任何 `GET`
- `stripe_api_write` 執行 `POST`、`PATCH`、`PUT`、`DELETE`

client 可以自動核准 `stripe_api_read`，部分寫入，像建立退款，Stripe 會要求人到 Dashboard 批准。

<Figure src="/blog-images/mcp-tool-discovery-stripe.webp" alt="流程圖，標題是 stripe_api_*。search 接 details，之後分成兩支：read 執行 GET，可以自動核准；write 執行 POST、DELETE 等，要人確認" width={1655} height={555} />

### Atlassian 依風險分三個執行入口

[Atlassian Rovo MCP v2](https://support.atlassian.com/atlassian-rovo-mcp-server/docs/supported-tools/) 只讓 `getJiraIssue`、`searchConfluence` 這類常用工具常駐，其他操作都透過四支工具取用：

- `discover` 用自然語言描述想做的事，回傳符合的操作名稱、參數，以及該交給哪一支 execute 執行
- `executeRead` 執行唯讀查詢
- `executeWrite` 執行新增、修改這類不會破壞資料的操作
- `executeDestructive` 執行刪除等無法復原的操作

client 可以照工具決定要不要放行，例如 `executeRead` 自動核准，`executeDestructive` 一律要人確認。

<Figure src="/blog-images/mcp-tool-discovery-atlassian.webp" alt="流程圖，標題是依風險分三個執行入口。discover 之後分成三支：executeRead 負責讀取，executeWrite 負責新增、修改，executeDestructive 負責刪除等破壞性操作" width={1441} height={685} />

### GitHub 依功能分組，需要時再打開

[GitHub MCP server](https://github.com/github/github-mcp-server) 把工具依功能分成 toolsets（issues、PR、actions……）。開啟 dynamic toolsets 模式後，一開始只有三支工具：

- `list_available_toolsets` 列出有哪些分組，以及各組有沒有打開
- `get_toolset_tools` 看某一組裡有哪些工具
- `enable_toolset` 把整組打開，裡面的工具才會出現在工具清單

這種方式最大的缺點是**顆粒度較粗**，但非常適合像 GitHub 這類**功能模組劃分明確**的系統。

<Figure src="/blog-images/mcp-tool-discovery-github.webp" alt="示意圖，標題是 enable_toolset('pull_requests')。三個分組並排：issues 和 actions 是灰色虛線、工具格子是空的；中間的 pull_requests 是橘色實線，裡面六支工具都載入了。下方註明只有被打開的那一組會進 context，其他組維持關閉" width={1440} height={697} />

### Cloudflare 讓 model 自己寫程式呼叫 API

Cloudflare 的 API 有超過 2500 個 endpoint，它們的 [MCP server](https://blog.cloudflare.com/code-mode-mcp/) 只開了兩支工具，整份定義大約 1000 token：

- `search` 從 OpenAPI spec 裡找出需要的 endpoint 和 schema
- `execute` 讓 model 寫一段 JavaScript，在沙盒裡呼叫 API

<Figure src="/blog-images/mcp-tool-discovery-cloudflare.webp" alt="示意圖，標題是 2500+ 個 endpoint，只開兩支工具。search 從 OpenAPI spec 找出要用的 endpoint；execute 指向一段在沙盒裡執行的程式碼：const zones = await api.get('/zones')，接著 zones.filter(z => z.paused)" width={1454} height={696} />

Cloudflare 把這個做法叫作 Code Mode。model 可以在一段程式裡串好幾個 API、自己過濾結果，省掉來回呼叫工具的次數。不過執行入口只有一個，沒辦法再依讀寫風險拆開。

---

## 我們的實作

### Read 工具的設計方法

讀取只會查資料，client 可以自動核准。這條路靠三支常駐在清單上的工具：

- `find_read` 用關鍵字或分類找讀取工具
- `describe_read` 回傳那支工具完整的說明和 schema
- `read` 指定工具名稱和參數去執行

<Figure src="/blog-images/mcp-tool-discovery-read-flow.webp" alt="橫向流程圖，標題是 Read 工具：只會讀取，client 可以自動核准。由左到右是 find_read（用關鍵字或分類找讀取工具）、describe_read（回傳那支工具的說明和 schema）、橘色的 read（帶上工具名稱和參數執行）" width={1630} height={542} />

### Write 工具的設計方法

寫入另外走一條路，沒有一支動作一支工具，而是靠三支常駐在清單上的工具：

- `find_action` 用關鍵字找寫入動作
- `describe_action` 回傳該動作的欄位和規則
- `create_changeset` 帶上動作和要改的項目建一份草稿

草稿要人在 MCP Apps 面板、確認頁或 Slack 批准才會執行。

<Figure src="/blog-images/mcp-tool-discovery-write-flow.webp" alt="橫向流程圖，標題是 Write 工具：先建草稿，人批准後才執行。由左到右是 find_action（用關鍵字找寫入動作）、describe_action（回傳該動作的欄位和規則）、create_changeset（帶上動作和要改的項目建草稿），最後是橘色的人批准，在 MCP Apps 面板、確認頁或 Slack" width={2152} height={542} />

### 預加載 MCP tools

我們用了預加載 MCP tool 的系統架構，因為我們先對照了 production log，發現前 20 名的讀取工具就涵蓋了 88% 的呼叫，所以預加載這些工具，就可以加快 MCP 的速度，用空間換時間。

<Figure src="/blog-images/mcp-tool-discovery-on-demand.webp" alt="示意圖分左右兩塊。左邊橘色框是常駐少數工具：寫入和常用工具一開始就在 context 裡。右邊虛線框是其他上百支工具，需要時才取用，依序是 search（用關鍵字找，只回傳名稱和摘要）、describe（拿選中那一支的參數定義）、execute（讀取自動核准，寫入要人確認）" width={1946} height={542} />

在預加載架構設計下，原本還會持續拓展的 MCP Tools 變成一個固定 255 KB 的大小。

<Figure src="/blog-images/mcp-tool-discovery-tools-list-size.webp" alt="長條圖，標題是 Claude Code 拿到的 tools/list 大小。改之前的長條是 612.9 KB，改之後的橘色長條只剩約四成，255.4 KB，少一半以上" width={1665} height={539} />

---

## 結論

當後台的功能一支一支變成 MCP 的 Tool，工具很快就會長到上百支，這時候如果全部放進 context，光是 Tool Schema 就會佔掉大半的 context，model 也更容易選錯工具。

看完 Stripe、Atlassian、GitHub、Cloudflare 的做法，會發現大家的方向很接近，都是只讓少數工具常駐，其他工具等需要時再去找。差別在於怎麼找，找到之後怎麼執行，以及讀和寫要不要分開把關。

我們最後選擇了 Stripe 加上 Atlassian 的做法，讀取和寫入各走一條「搜尋 → 看細節 → 執行」的路。讀取可以讓 client 自動核准，寫入則一定要人批准才會執行。至於哪些工具要常駐，我們是對照 production log 決定的，留下呼叫數前 20 名的讀取工具，預加載的 tools 就從還會持續上升的 613 KB 降到固定的 255 KB。

因為我們還在探索階段，之後工具一定還會再增加，但有了這個架構，新增的工具只要放進目錄裡，不會再撐大預加載的 context。

接下來我們也會持續看 Dashboard，調整常駐清單，把太少用的工具淘汰掉。

---

## 參考資料

- [Stripe MCP](https://docs.stripe.com/mcp)
- [Atlassian Rovo MCP Server: Supported tools](https://support.atlassian.com/atlassian-rovo-mcp-server/docs/supported-tools/)
- [GitHub MCP Server](https://github.com/github/github-mcp-server)
- [Cloudflare: Code Mode: give agents an entire API in 1,000 tokens](https://blog.cloudflare.com/code-mode-mcp/)

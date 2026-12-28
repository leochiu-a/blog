---
title: "Agent 怎麼產生 UI？A2UI、json-render、OpenUI 與 MCP Apps 的生態系地圖"
subtitle: "用「agent 對畫面有多少控制權」把 generative UI 的各家做法分成三層"
description: "A2UI、json-render、OpenUI、MCP Apps、AG-UI 這些名字最近一起冒出來，但它們解決的不是同一個問題。用 agent 對畫面的控制權由小到大，把 generative UI 的生態系分成預先寫好的元件、宣告式 UI、開放式 HTML 三層，再補上傳輸協定，整理各家落在哪裡，以及做產品時該怎麼選。"
datetime: "2026-12-06"
readTime: "10 min"
category: "professional"
tags: ["Generative UI", "A2UI", "MCP Apps", "AG-UI", "AI Agent"]
ogImage: "/blog-images/agent-generative-ui-ecosystem-hero.webp"
draft: true
---

<Figure src="/blog-images/agent-generative-ui-ecosystem-hero.webp" alt="線條插畫，白底配橘色點綴。左邊一個穿圍裙的人雙手撐在淡橘色工作桌上，笑著看桌上的三層木架：底層是固定的收納盒，中層是可以調整的隔板和插栓，頂層是用積木蓋的小房子。右邊一個小機器人站在凳子上，一手拿著工具，一手指向頂層的積木。" width={2720} height={1530} hero />

[上一篇](/blog/mcp-tool-discovery/)提到，我們後台 MCP 的寫入操作會先建一份草稿，再讓人在 MCP Apps 的面板上批准。做這個面板的時候我發現，讓 agent 回一段文字很簡單，讓它回一個「可以按的畫面」就複雜很多。

<LinkCard href="/blog/mcp-tool-discovery/" />

這一年多來，跟 agent 產生 UI 有關的名字一直冒出來。Google 推了 A2UI，Vercel 開源了 json-render，Thesys 喊出 OpenUI，MCP 多了 MCP Apps，CopilotKit 又有一個 AG-UI。名字都很像，看介紹也都說自己在做 generative UI，但仔細看會發現它們根本不在同一層。

這篇不會深入任何一家的 API，只想畫一張地圖，讓你看到一個新名字的時候，知道它該放在哪個位置。

---

## 先看整張地圖

我用一個問題把這些專案分開，就是 agent 對畫面有多少控制權。

| | 第一層：預先寫好的元件 | 第二層：宣告式 UI | 第三層：開放式 HTML |
| --- | --- | --- | --- |
| agent 的控制權 | 小 | 中 | 大 |
| agent 做什麼 | 決定要不要叫出元件 | 用元件目錄拼出畫面的描述 | 直接寫 HTML / JS |
| 代表 | AI SDK tool UI、CopilotKit、Tambo | A2UI、json-render、OpenUI、Adaptive Cards（前身） | MCP Apps、Gemini dynamic view、Claude Artifacts |

越往第三層，agent 能做出的畫面越自由，但安全、品牌一致性和效能也越難管。很多爭論說穿了都是在問「這個情境應該放在哪一層」。

三層之外還有一層傳輸層，像是 AG-UI、A2A、MCP，它處理的是 agent 和前端之間怎麼溝通，可以搭配任何一層使用。

---

## 第一層：預先寫好的元件

最早、也最常見的做法是工程師先把元件寫好，agent 只負責決定什麼時候用它。

例如使用者問天氣，model 呼叫 `getWeather` 這支 tool，前端看到 tool 的結果，就渲染一張寫好的天氣卡片。model 從頭到尾都沒碰到 UI，它只是叫了一支 tool。

- [Vercel AI SDK](https://ai-sdk.dev/docs/ai-sdk-ui/generative-user-interfaces) 把 tool 呼叫和結果放進訊息裡，前端依 tool 名稱決定要渲染哪個 React 元件
- [CopilotKit](https://www.copilotkit.ai/) 讓前端註冊可以被 agent 呼叫的元件和動作
- [Tambo](https://tambo.co/) 往前多走一步，用 Zod schema 註冊元件，讓 model 除了挑元件，也能決定要傳哪些 props

這一層的好處是畫面完全在你掌控之內，設計、無障礙、效能都照原本的標準走。缺點是 agent 想不出新版面，每多一種畫面就要多寫一個元件。

---

## 第二層：宣告式 UI

第二層是這一年最熱鬧的地方，A2UI、json-render、OpenUI 都在這裡。

它們的做法很接近。client 先提供一份元件目錄，告訴 model 有哪些元件、每個元件吃什麼參數。model 不寫程式碼，只輸出一段結構化的描述，說明要用哪些元件、怎麼排、資料綁到哪裡。client 拿到描述之後，用自己的元件渲染出來。

下面是一段示意，不是任何一家的實際格式：

```json
{
  "type": "Card",
  "children": [
    { "type": "Text", "value": "東京晴空塔門票" },
    { "type": "DatePicker", "bind": "/booking/date" },
    { "type": "Button", "label": "查詢空位", "action": "checkAvailability" }
  ]
}
```

因為 model 只能用目錄裡的元件，它沒辦法塞進任意的程式碼，畫面也會沿用你的設計系統。同一份描述可以交給 Web、iOS、Android 各自的渲染器，這是第三層做不到的。

### Adaptive Cards 是這個想法的前身

這個做法並不新。Microsoft 在 2017 年推出 [Adaptive Cards](https://learn.microsoft.com/en-us/adaptive-cards/)，用 JSON 描述一張卡片，交給 Teams、Outlook 和 Bot Framework 各自渲染。當時要解決的問題是每個平台都有自己的卡片格式，跟今天幾乎一樣，只是產生 JSON 的從工程師換成了 model。

### A2UI

[A2UI](https://github.com/google/A2UI)（Agent-to-User Interface）是 Google 在 2025 年底開源的協定，主打跨框架、跨平台。v0.9 在 2026 年 4 月發布，2026 年 11 月推出 1.0。

它最大的特色是渲染器的覆蓋範圍。Web 有 React、Angular、Lit，行動和桌面有 Flutter，原生有 SwiftUI 和 Jetpack Compose。1.0 加了雙向的 function call，讓畫面上的元件可以回頭問後端，例如日期選擇器即時查有沒有空位，不用每次都繞回 model。

A2UI 的描述可以透過 A2A 或 MCP 送到前端，Google 自己也寫了一篇說明怎麼[把 A2UI 放進 MCP Apps](https://developers.googleblog.com/en/a2ui-and-mcp-apps/)。

### json-render

[json-render](https://github.com/vercel-labs/json-render) 是 Vercel Labs 在 2026 年 1 月開源的框架。開發者先定義 model 能用的元件、動作和資料綁定，model 輸出 JSON，前端邊收邊渲染。

它跟 Vercel AI SDK 接得很順，渲染器涵蓋 React、Vue、Svelte、Angular、Solid，也內建一套 shadcn/ui 元件。LangChain 的文件介紹宣告式 generative UI 時，用的就是 json-render。不過到目前為止，Vercel 自己還是把它定位成實驗性質。

### OpenUI

[OpenUI](https://github.com/thesysdev/openui) 來自 Thesys，前身是他們的 C1 API。它跟前兩者最大的差別，是它不用 JSON，自己設計了一種專門給 model 串流輸出的精簡語言 OpenUI Lang。

Thesys 公布的 benchmark 說，同樣的畫面用 OpenUI Lang 描述，token 數大約是 JSON 格式的一半。這個數字是官方自己測的，可以參考，但要記得只用了一個 model 測。

OpenUI 的名字叫「open standard」，不過目前的生態系幾乎都在 React。另外要注意，它跟 wandb 的 open-ui、SAP 的 OpenUI5 都是不同的東西，搜尋的時候很容易混在一起。

### ChatKit widgets

OpenAI 在 2025 年 DevDay 推出的 [ChatKit](https://platform.openai.com/docs/guides/chatkit) 也有一套 widget，讓 agent 在對話裡回傳卡片、表單這類元件。概念跟這一層相同，只是它綁在 OpenAI 自己的 ChatKit 前端裡，比較像產品功能，而不是開放的協定。

---

## 第三層：開放式 HTML

第三層把控制權完全交給 model，讓它直接產生 HTML、CSS 和 JavaScript，放在 sandbox 裡執行。

### MCP Apps

[MCP Apps](https://blog.modelcontextprotocol.io/posts/2026-01-26-mcp-apps/) 在 2026 年 1 月成為 MCP 的官方 extension，由社群的 MCP-UI 和 OpenAI 的 Apps SDK 合併而來，Anthropic、OpenAI 和 MCP-UI 一起制定。

做法是 MCP server 的 tool 在 metadata 裡指向一個 `ui://` 開頭的 resource，裡面是打包好的 HTML。host 拿到之後放進 sandbox iframe 執行，畫面和 host 之間再透過訊息溝通。Claude、ChatGPT、VS Code、Cursor 都已經支援。

嚴格來說，MCP Apps 的 HTML 通常是工程師事先寫好的，不一定是 model 當場生成，所以它比較像第三層的「容器」，裡面要放什麼由你決定。這也是為什麼 A2UI 1.0 的渲染器可以直接跑在 MCP Apps 裡，兩者是可以疊在一起用的。我們後台的批准面板就是一個 MCP Apps。

### 讓 model 當場寫畫面

會讓 model 當場生成畫面的，目前主要是 AI 助理自己的產品，例如下面這幾個。

- Google 在 2025 年 11 月於 Gemini app 推出 [dynamic view 和 visual layout](https://research.google/blog/generative-ui-a-rich-custom-visual-interactive-user-experience-for-any-prompt/)，針對每個問題寫出一個互動式的頁面
- Claude 的 Artifacts 讓 model 在對話旁邊產生一個可以操作的頁面
- CopilotKit 也提出 Open Generative UI，讓 agent 把完整的 HTML 串流到 iframe 裡

Google 的研究提到，使用者對這種生成頁面的偏好已經接近人類設計師的作品，但產生一個頁面可能要一分鐘以上，內容偶爾也會出錯。對一般產品來說，速度和穩定度都還是門檻。

---

## 傳輸層：AG-UI 和它的鄰居

前面三層講的都是「畫面長什麼樣子」，傳輸層管的則是「agent 和前端怎麼講話」。

[AG-UI](https://docs.ag-ui.com/introduction)（Agent-User Interaction Protocol）是 CopilotKit 和 LangGraph、CrewAI 一起推的協定。它定義了 16 種左右的事件，涵蓋訊息串流、tool 呼叫、狀態同步和一次執行的開始與結束，讓前端不用針對每個 agent 框架各寫一套接法。

最容易搞混的是 AG-UI 和 A2UI。名字只差一個字母，但 AG-UI 是管線，A2UI 是管線裡流動的內容。實際上你可以用 AG-UI 的事件送一段 A2UI 的描述，兩者並不衝突。

另外兩個鄰居各有分工。A2A 處理 agent 和 agent 之間的溝通，MCP 處理 agent 和工具之間的溝通，MCP Apps 則是在 MCP 上多加了一條送 UI 的路。

---

## 哪些東西不算在這張地圖裡

有兩類東西常被一起討論，但不在這篇的範圍內。

第一類是用 AI 寫出整個 App，例如 v0、Lovable、Google Stitch。它們產出的是開發階段的程式碼，寫完之後要經過部署才會變成產品，使用者跟 agent 對話的當下並不會即時產生畫面。

第二類方向剛好相反，是讓 agent 去「使用」既有的 UI，例如 computer use，或是讓網站直接把功能開放給 agent 的 WebMCP。這部分我在另一篇文章整理過。

<LinkCard href="/blog/chrome-built-in-ai-and-webmcp/" />

---

## 總表

| 專案 | 層級 | 誰做的 | 格式 | 平台 | 狀態 |
| --- | --- | --- | --- | --- | --- |
| AI SDK tool UI | 第一層 | Vercel | tool 結果 + React 元件 | React 等 | 穩定 |
| CopilotKit | 第一層 | CopilotKit | 前端註冊的元件 | React | 穩定 |
| Tambo | 第一層 | Tambo | 元件 + Zod schema | React | 穩定 |
| Adaptive Cards | 第二層 | Microsoft | JSON | Teams、Outlook 等 | 穩定，前身 |
| A2UI | 第二層 | Google | JSON | Web、Flutter、iOS、Android | 規格 1.0 |
| json-render | 第二層 | Vercel Labs | JSON（JSONL 串流） | React、Vue、Svelte 等 | 0.x，實驗性質 |
| OpenUI | 第二層 | Thesys | OpenUI Lang | 以 React 為主 | React 套件 1.x |
| ChatKit widgets | 第二層 | OpenAI | widget 定義 | ChatKit | 穩定，綁平台 |
| MCP Apps | 第三層 | MCP（Anthropic、OpenAI 等） | HTML in iframe | 支援的 MCP host | 官方 extension |
| Gemini dynamic view | 第三層 | Google | model 生成的 HTML | Gemini app | 實驗 |
| AG-UI | 傳輸層 | CopilotKit 等 | 事件串流 | 多種 agent 框架 | 穩定 |

---

## 做產品時該怎麼選

我自己的判斷方式是看這個畫面出現的頻率，以及出錯的代價。

高頻而且固定的流程，例如訂購、付款、退款，就用第一層。這些畫面值得工程師好好寫，也不該讓 model 有發揮空間。

需要彈性但又要守住品牌的情境，例如依使用者的問題組出不同的比較表或篩選器，適合第二層。如果你同時有 Web 和原生 App，A2UI 的跨平台渲染器會是很大的優勢；如果團隊只做 React、又已經在用 AI SDK，json-render 接起來最省事。

一次性的視覺化、探索性的問答，或是要放進 Claude、ChatGPT 這類別人的介面裡，就看第三層。要進別人的 host，MCP Apps 幾乎是目前唯一的共同語言。

---

## 結語

這張地圖還在快速變動。一年前 A2UI 還是 v0.8，MCP Apps 還只是一份提案，現在都已經有了穩定版本。

不過有一件事看起來已經有共識，就是「元件目錄加上宣告式描述」會是主流。不管是 Google、Vercel 還是 Thesys，大家選的都是讓 model 在你畫好的範圍裡組畫面，而不是讓它從零開始寫。各家的差別，主要在格式、平台和串流方式。

下一篇我想實際拿同一個需求，分別用 A2UI、json-render 和 OpenUI 做一次，比較寫起來和用起來的差別。

---

## 參考資料

- [Google Developers Blog: Introducing A2UI](https://developers.googleblog.com/en/introducing-a2ui-an-open-project-for-agent-driven-interfaces/)
- [Google Developers Blog: A2UI v0.9](https://developers.googleblog.com/en/a2ui-v0-9-generative-ui/)
- [Google Developers Blog: A2UI 1.0](https://developers.googleblog.com/en/a2ui-1-0-generative-ui)
- [Google Developers Blog: A2UI + MCP Apps](https://developers.googleblog.com/en/a2ui-and-mcp-apps/)
- [vercel-labs/json-render](https://github.com/vercel-labs/json-render)
- [InfoQ: Vercel json-render](https://www.infoq.com/news/2026/03/vercel-json-render)
- [thesysdev/openui](https://github.com/thesysdev/openui)
- [MCP Apps 官方公告](https://blog.modelcontextprotocol.io/posts/2026-01-26-mcp-apps/)
- [AG-UI 文件](https://docs.ag-ui.com/introduction)
- [Google Research: Generative UI](https://research.google/blog/generative-ui-a-rich-custom-visual-interactive-user-experience-for-any-prompt/)
- [Microsoft: Adaptive Cards](https://learn.microsoft.com/en-us/adaptive-cards/)

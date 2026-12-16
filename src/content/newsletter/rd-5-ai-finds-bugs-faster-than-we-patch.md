---
title: RD#5 AI 找漏洞比人修得快
subtitle: P-256 憑證明年 2 月底開始被拒絕，orjson 的重大漏洞到現在還沒有修補版
description: RD#5 —— P-256 憑證的淘汰期限、orjson 無人修補的重大漏洞、Mozilla 三週找到 146 個 Firefox bug 的 agent pipeline、GPT-6.3 Astra 與 Muse Ember 1.1，加上資料 agent 的 context 實測、React 19 表單與 CSS Wrapped 2026。
datetime: 2026-12-15T00:00:00+08:00
---

## 最近寫的文章

### [如何設計上百個工具的 MCP？拆解 Stripe、Atlassian 等大廠的架構設計](/blog/mcp-tool-discovery/)

*Leo Chiu*

後台的業務很複雜，轉成 MCP 之後，工具可能有上百支。

工具一多，光是定義就會塞滿 context，模型也容易選錯工具。

大公司怎麼解決這個問題？我看了 Stripe、Atlassian、GitHub 和 Cloudflare 的做法，它們都只讓少數工具常駐，其他的等到要用時再去找。

我們的後台 MCP 也照這個思路改，只預先載入最常用的 20 支讀取工具，大小從 613 KB 降到 255 KB。

### [後台真的會被 MCP 取代嗎？從 MCP Apps 到 WebMCP 的實測與思考](/blog/admin-panel-mcp-and-webmcp/)

*Leo Chiu*

有一種說法是，agent 已經可以透過 MCP 拿資料、改設定，以後就不需要後台了。

我覺得不會。後台是人確認 agent 做了什麼的地方，批次操作、權限和稽核，都很難搬進對話框。

我還用 Chrome 156 實測了 Cloudflare 的後台，想看它有沒有支援 WebMCP，結果註冊的工具是 0 個。

## AI 找漏洞比人修得快

### [Ahead of the deadline: How Cloudflare is upgrading your domain's cryptography](https://blog.cloudflare.com/pq-your-domain/)

*Cloudflare*

網站的 HTTPS 憑證，很多是用一種叫 P-256 的密鑰簽發的。

最近，AI 找到了傳統密碼學的新弱點，而且不需要量子電腦就能利用。美國政府因此在 12 月初呼籲，大家盡快換成後量子密碼。

瀏覽器和作業系統也訂了期限。Windows 從明年 2 月 23 日起，不再信任 P-256 的 CA 憑證，Chrome、Apple 和 Edge 則是 3 月 15 日。

如果你的憑證由 Cloudflare 代管，什麼都不用做，他們會在 1 月 15 日前全部換成 P-384，總共超過一億張。

如果憑證是自己上傳的，就要在 2 月 23 日前檢查，用到 P-256 CA 的必須重簽。

### [Unpatched critical vulnerabilities in orjson](https://blog.trailofbits.com/2026/12/10/unpatched-critical-vulnerabilities-in-orjson/)

*Trail of Bits*

orjson 是 Python 的 JSON 函式庫，速度大約是標準函式庫的 10 倍，每天有 800 萬次下載。

資安公司 Trail of Bits 和 OpenAI 各自發現，它有嚴重的漏洞，攻擊者可能藉此執行任意程式碼。

麻煩的是，這個漏洞沒有人修。Trail of Bits 從 8 月開始通報，維護者只回過一次信，後來還發布了兩個新版本，漏洞都還在。

退回舊版也不保險，因為更早的版本可能一樣有問題。

目前的辦法是換成標準函式庫的 `json`，或是另一個套件 `jiter`。來不及換的話，Trail of Bits 做了一個暫時的分支 `meteorjson`，會維護到明年 5 月底。

### [How Mozilla used GPT-6 Cyber to find 146 Firefox bugs](https://openai.com/business/customer-stories/mozilla-firefox-security)

*OpenAI*

Mozilla 用 GPT-6 Cyber 檢查 Firefox 的原始碼，大約三週就找到 146 個 bug，其中 17 個是高嚴重度。

為了減少誤報，AI 說有 bug 不算數，必須拿出證據，比如一個能讓 Firefox 當掉的測試案例。

然後，再派第二個 agent 去檢查第一個 agent，看它有沒有偷改程式碼，故意製造當機。

### [Open-sourcing the new security-audit skill](https://blog.cloudflare.com/new-security-audit-skill/)

*Cloudflare*

Cloudflare 在 6 月開源了一個資安檢查的 skill，現在已經有 8 萬多顆星。最近，他們把它重寫了。

舊版是用 prompt 告訴模型每一步該做什麼，但是模型有時會漏看，甚至編造執行結果。

新版改用腳本控制流程，模型只負責看程式碼、做判斷。

他們拿自家 10 個已經修好的 bug 來測試，新版找到 7 個，第 8 個找到一部分，總共花了 190 美元。沒找到的兩個，都在它沒有讀到的第三方函式庫裡。

## 新模型

### [Introducing GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra)

*OpenAI*

OpenAI 發布了新的旗艦模型，價格不變，API 的速度快了 25%。

根據 OpenAI 公布的數字，它在 Terminal-Bench 4.1 拿到 67.3%，Claude Fable 5.2 是 65.8%，兩者差不多。

但是，成本差很多。完成一個任務，Fable 5.2 平均要花 49.98 美元，它只要 4.40 美元。

它還多了一個 persistent mode，可以讓模型針對同一個難題，連續想上好幾個小時，甚至超過一天。

### [Muse Ember 1.1: Pushing the Intelligence-Efficiency Frontier](https://research.meta.ai/blog/muse-ember-1-1)

*Meta*

現在的 agent 常常是一個大模型負責規劃，再把工作分給很多小模型去做。小模型的用量很大，所以價格很重要。

Meta 的 Muse Ember 1.1 就是這種小模型，每百萬 token 的輸入是 0.07 美元，輸出是 0.35 美元，prompt 再長也不加價。

Meta 表示，完成同樣的任務，它的成本大約是上一代的一半。

### [Updating the alignment and AI R&D risk assessments from our August Risk Report](https://www.anthropic.com/news/risk-report-updates)

*Anthropic*

Anthropic 延後了下一代模型，預訓練要等到明年 1 月才開始。

原因是他們內部最強的模型進步太快，風險變得很難評估。

用 AI 來訓練下一代 AI，這件事的風險在 8 月還是「low」，現在改成了「uncertain」，意思是他們沒有把握再說風險很低。

Anthropic 也承認，如果是最頂尖的駭客想偷模型，目前沒有一家 AI 公司擋得住。

## 開發者與 AI 的分工

### [Analytics Agent Bench: Lessons From 150+ runs](https://contextandchaos.substack.com/p/analytics-agent-bench-lessons-from)

*Himanshu Sikaria*

很多公司想讓 AI 直接查資料庫，你問一句話，它就寫 SQL 給你答案。

問題是，它常常答錯。作者拿 107 個真實的商業問題來測試，只告訴模型有哪些資料表，正確率是 32%。

一般的想法是多寫一點文件，把每張表解釋清楚。但是，這樣做最多只到 44%。

後來，作者改成從分析師以前寫過的 SQL 裡，整理出各種指標的算法，正確率一下子到了 83%。

為什麼差這麼多？因為有些規則從來沒有人寫進文件，比如報名研討會但沒出席的人不能算，它們只存在分析師的 SQL 裡。

### [Jammed typewriters](https://mikefisher.substack.com/p/jammed-typewriters)

*Mike Fisher*

我們每天用的 QWERTY 鍵盤，當初為什麼這樣排，歷史學家到現在還有爭論。原因早就說不清了，大家還是照用。

作者認為，軟體開發也有這樣的流程。Story points 和兩週一次的 sprint，都是因為寫程式很花時間才發明的。

現在有了 AI，寫程式變快了，這些流程卻沒有變。

有一份調查追蹤了 22,000 名開發者，AI 用得多的團隊，完成的 epic 多了 66%，但是 review 的時間變成五倍，每週部署的次數反而少了 11.7%。

也就是說，程式碼寫得更快，卻塞在 review 那一關。

### [Building a bare-metal cloud provider with 48 people: Railway](https://newsletter.pragmaticengineer.com/p/building-a-bare-metal-cloud-provider)

*The Pragmatic Engineer · Gergely Orosz*

Railway 是一個雲端平台，公司不到 50 人，用戶超過 500 萬。

他們原本租用 Google 的雲端，遇到嚴重當機後，決定自己蓋機房。創辦人算過，一台伺服器只要 2.5 個月就能回本，而業界一般的說法是四年。

訪談裡還有一個數字。今年 1 月，Railway 的用戶只有 5% 是 AI agent，現在已經是 70%。

## 前端

### [Action prop with and without useActionState](https://www.gmoniava.com/blog/react-forms-beyond-onsubmit-useactionstate)

*Giorgi Moniava*

React 19 的表單，可以把函式直接傳給 `action`，也可以再包一層 `useActionState`。兩者有什麼差別？

最大的差別是連續送出的時候。只用 `action`，幾個請求會同時執行，後面的可能讀到舊資料。用 `useActionState`，請求會排隊，一個做完才做下一個。

另外，`useActionState` 會直接給你 `isPending` 和回傳結果，不必為了顯示「送出中」，再拆一個子元件出來。

### [CSS Wrapped 2026](https://developer.chrome.com/blog/css-wrapped-2026)

*Chrome DevRel*

Chrome 團隊每年年底，都會回顧這一年新增的 CSS 功能，今年有 33 個。

很多以前要寫 JavaScript 的效果，現在不用寫了。

比如，用方向鍵在一排按鈕之間移動，加上 `[focusgroup]` 屬性就可以。頁面往下捲時收起導覽列，可以用 `scroll-state`。捲到某個位置才播放動畫，也有了 Scroll-Triggered Animations。

不過，這些是 Chrome 的功能，其他瀏覽器還要再查支援度。

## 心態與生活

### [3-2-1：關於犯錯、怎麼面對競爭，以及選擇自己的人生](https://jamesclear.com/3-2-1/december-10-2026)

*James Clear*

James Clear 這一期談到犯錯。

他說，犯錯沒有那麼糟，只要你不再往上加。很多時候，造成傷害的是犯錯之後的反應，比如不肯承認，或者急著做出另一個更糟的決定。

他還引用了漫畫《凱文與霍布斯》作者的一句話。

> 一天一天看，好像什麼都沒變。但是沒過多久，一切都不一樣了。

### [Seven phrases I stole from staff engineers](https://louisedeason.substack.com/p/seven-phrases-i-stole-from-staff)

*Louise Deason*

作者發現，資深工程師開會的時候，常常只問一個問題，就能把離題的討論拉回來。

作者把聽過的問題記下來，一共七句。

> - 我們到底在解決什麼問題？
> - 做到什麼程度算完成？
> - 什麼情況下，你會改變想法？
> - 這件事由誰決定？
> - 能上線的 MVP 是什麼？
> - 我們假設了哪些事，可能是錯的？
> - 我可能漏了什麼，可以帶我走一遍嗎？

作者提醒，你必須是真的想知道答案，這些問題才有用。

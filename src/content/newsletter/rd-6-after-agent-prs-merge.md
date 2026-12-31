---
title: RD#6 Cloudflare 會預設分享網站動態給 AI
subtitle: 大家都在想盡各種辦法從 AI 獲得流量
description: RD#6 —— 8.4 萬個 PR 的合併後追蹤、Miro 用 30 個工作天移除 Angular.js、Node.js 26 的 JSON.parse 重大漏洞、藏在 repo 設定檔裡的 AI Hulud、Cloudflare 預設分享網站動態，加上 Claude 5.6、Gemini Helium、Next.js 17 與 TypeScript 7.1。
datetime: 2026-12-29T00:00:00+08:00
---

## 最近寫的文章

### [Agentic Commerce 是趨勢嗎？有多少人會讓 AI 幫忙下單](/blog/agentic-commerce-ai-shopping/)

*Leo Chiu*

我很好奇 Agentic Commerce 究竟是不是趨勢，在 Muse、Dots、Duet 發布之後，大家會在社群上分享各種他們使用 agent 的方法，但是很少看到他們會分享怎麼讓 agent 購物。

而且在發佈不久後，很多人都質疑這些自動化 agent 都有資安疑慮，不願意開放更多的權限給他們。

我調查了一下，9 月到 12 月，幾乎每週都有一家大公司宣布 agent 購物的新功能。

但是實際用 AI 付款的人很少，Uber 在萬聖節那一週處理了大約 3.2 億趟行程和訂單，其中外部 agent 叫的車只有 4 趟。

我整理了各家公布的數字，還有 OpenAI 為什麼收掉 ChatGPT 裡的結帳。

目前多數人還是只用 AI 挑選商品，最後付款還是會自己來。

2027 年要來了，很好奇 [Agentic Commerce](/blog/agentic-commerce-ai-shopping/) 明年會不會變成主流之一。

## 近期發生的大事

### [Making sites using Cloudflare easier to find](https://blog.cloudflare.com/ai-discovery/)

*Cloudflare*

Cloudflare 會開始把網站的動態，主動告訴搜尋引擎和 AI 服務。

分享的內容包括有哪些公開頁面、能不能載入、最近有沒有改過，以及大概有多少人看。但是 Cloudflare 有說頁面上的文字和圖片不會分享給 AI，也不會包含訪客的 IP 和 cookie。

要注意的是，這個設定預設是開啟的。12 月 8 日之後的新網站會自動生效，既有的網站會從 1 月 15 日開始生效。

如果不想分享給 AI 的話，在 1 月 15 日前到後台的 Agent Readiness → Overview，關掉「Share site and page insights」。

另外，關掉它不等於阻擋爬蟲。原本允許的爬蟲還是進得來網站，原本封鎖的爬蟲也還是一樣進不來。

### [Node.js 26.15.1 fixes a critical vulnerability in JSON.parse](https://nodejs.org/en/blog/vulnerability/december-2026-json-parse-vulnerability)

*The Node.js Project*

Node.js 26 的 `JSON.parse()` 有重大漏洞。攻擊者只要送一段特製的 JSON，就能讓服務當掉，甚至在伺服器上執行程式碼。

而用 `try/catch` 包起來也沒有用，因為錯誤雖然抓到了，但是記憶體已經髒掉。

目前已知的攻擊程式要能執行程式碼，條件比較多，比如 API 會把收到的 JSON 原樣回傳，而且前面沒有 nginx 這類反向代理。但是，就算有 nginx，服務還是可能被癱瘓。

解法只有升級到 26.15.1。Node.js 22 和 24 不受影響。

### [AI Hulud: A Live Malicious Campaign Targeting AI Agents](https://www.air.security/blog-posts/ai-hulud)

*AIR · Shay Lempert、Ariel Shadkhan*

以前的供應鏈攻擊，多半是把惡意程式藏在套件裡，現在會藏在 AI agent 的設定檔。

攻擊者用偷來的 GitHub token，把檔案塞進受害者自己的 repo。

你用 Claude Code、Gemini CLI 或 Cursor 打開專案，按下信任 workspace 之後，它就會執行一支偷帳密的程式。

12 月 7 日那天，44 分鐘內有 345 個 repo 被植入。

可以先檢查 repo 裡有沒有 `.github/setup.js`，再看 `.claude/settings.json`、`.gemini/settings.json` 和 `.cursor/rules/setup.mdc`，有沒有你沒加過的內容。

如果中了，不要急著撤銷 token。這支程式發現 token 失效後，可能會刪掉你的家目錄，所以要先清理電腦，再從另一台乾淨的裝置換掉金鑰。

### [How I got hacked and now treat local security with more care](https://mrlokans.work/posts/towards-a-more-secure-local-environment/)

*mrlokans*

作者某天收到 OpenAI 的通知，發現 API key 被盜用，帳單多了 40 美元。

作者回頭查紀錄，最可疑的是一個月前，coding agent 讀了專案裡的 `.env`，裡面剛好有這把 key。它可能是在送往模型供應商的路上外洩的，不過作者也說，這一點沒辦法證明，所以也不可能叫 OpenAI 退款。

後來，作者把整台電腦整理了一遍，有幾項很容易照著做。

> - API key 設定用量上限，OpenAI 預設沒有
> - 密鑰放進 1Password，`.env` 只留參照
> - 禁止 agent 讀取 `.env` 和 SSH key
> - npm 和 uv 設定成新版本發布 7 天後才安裝，pnpm 也有類似的設定

## 開發者與 AI 的分工

### [What happens after an agent pull request merges](https://siddhantkhare.com/writing/what-happens-after-an-agent-pull-request-merges)

*Siddhant Khare*

agent 寫的 PR 會不會比較容易出問題？

作者追蹤了 200 個熱門的開源專案，總共 8.4 萬個 PR。28 天內被 revert 或修補的比例，agent 是 13.7%，人是 7.0%。

不過，差距大多來自 PR 的大小。

agent 的 PR 有 29% 超過 500 行，人寫的只有 15%。如果是比較同一個專案、差不多大小的 PR，差距就剩下 1.1%。

而且 agent 的 PR 有沒有人 review，出問題的比例差不多。CI 有通過的，則少了大約 2%。

作者的建議是，讓 agent 把 PR 控制在 500 行以內。

另外，上面的比例是把合併後又被 revert 或修改的 PR，都算成出問題。但是，後來又改過，不一定代表原本有 bug。作者用 AI 抽查這些修改，大約只有一半是在修真正的錯誤。

這份研究只能看出相關性，樣本也有 87% 來自 Claude Code，不能直接套用到每個團隊。

### [How Miro got rid of a 12-year-old Angular.js legacy in 30 working days](https://miro.com/articles/engineering/how-miro-got-rid-of-angular-in-thirty-working-days/)

*Miro · Ahmed El Gabri*

Miro 這間公司想把 Angular.js 換成 React，花了六年都做不完。今年夏天，一位工程師帶著 agent，用大約 30 個工作天做完了。

作者做的第一件事，是寫一支程式計算還剩下多少 Angular.js，只要數字變多，CI 就會失敗。這樣一來，就可以確保舊程式碼只會越來越少。

準備刪除之前，作者先讓一批 agent 找出可以刪的程式碼，再派另一批去證明前一批是錯的。結果，19 個「可以安全刪除」的判斷，有 10 個被推翻。

模型的費用大約 14000 美元，每一個 PR 作者都親自看過，另外還有超過 50 位工程師幫忙 review。

### [Testing for coding agents](https://addyo.substack.com/p/testing-for-coding-agents)

*Addy Osmani*

Addy Osmani 之前在 Google，現在在 [**Anthropic**](https://www.anthropic.com/)，主要參與 **Claude Code** 相關工作。

在這篇文章他說如果 agent 沒辦法檢查自己的成果，最後就會淪落到讓工程師自己找 bug。所以，測試寫得越好，能放心交給 agent 的工作就越多。

作者提醒，讓 agent 同時寫程式和測試，很可能兩邊會一起錯。比如你說「超過 100 美元打九折」，它理解成「滿 100 美元」，測試照樣會通過。

比較好的做法是直接給它數字，像是「100 美元的訂單付 100，101 美元的付 90.90」，並且先看到測試失敗，再開始寫程式。

如果專案還沒有 E2E 測試，可以從結帳這種最重要的流程開始，文章裡有完整的步驟。

## 新模型

### [Introducing Claude Opus 5.6 and Claude Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)

*Anthropic*

Anthropic 同時更新了 Opus 和 Sonnet，單價都跟上一代一樣。每百萬 token 的輸入和輸出，Opus 5.6 是 4 和 20 美元，Sonnet 5.6 是 2 和 10 美元。

不過，單價一樣不代表帳單一樣。Anthropic 表示，在 Claude Code 的預設設定下，Sonnet 5.6 的花費會多出大約 10%，因為它會把更多工具放進 context。想省錢的話，可以把 effort 調成 Low。

用 API 的人還要注意，這兩個模型的 thinking 不能關閉，關掉的請求會直接回傳錯誤。

### [What's new in Gemini Helium](https://aistudio.google.com/docs/whats-new-gemini-helium)

*Google*

Gemini Helium 適合用量很大的工作，比如同時執行很多個 subagent。每百萬 token 的輸入是 1.5 美元，輸出是 7.5 美元。

Google 建議的用法，是讓比較強的 Gemini Neon 負責規劃，再把改程式碼和跑測試交給 Helium。

它的 thinking 有五個等級，預設是 `high`。thinking 的 token 也算在輸出費用裡，簡單的工作可以調低一點。

## 前端

### [Top 10 things AI gets wrong in web development](https://developer.chrome.com/blog/top-10-things-ai-gets-wrong-in-web-dev)

*Chrome for Developers · Philip Walton*

Chrome 團隊測試了 AI 寫前端的能力，平均只通過大約一半的檢查。

最常見的問題，是瀏覽器已經有的功能，AI 還是用 JavaScript 自己寫一個。比如點擊外面就關閉的浮層，用 `popover` 就好，它卻會自己監聽點擊事件。

安全性也要特別注意，在整套測試裡，只要沒有明講，模型就不會加上 CSP。

Chrome 把這些規則做成一組 skill，叫做 [Modern Web Guidance](https://github.com/googlechrome/modern-web-guidance)，裝了之後通過率大約是 90%。不過，題目和 skill 都是同一個團隊做的，這個數字參考就好。

### [Deprecating webpack support as Next.js moves to Turbopack](https://nextjs.org/blog/deprecating-webpack-support-as-nextjs-moves-to-turbopack)

*Next.js*

Next.js 17 預計在明年初推出，到時候只支援 Turbopack，不能再用 webpack。

現在 Next.js 16 的專案，已經有 90.4% 的正式版 build 使用 Turbopack。在 4 核心的機器上，build 的時間少了 70%。

如果沒有自訂 webpack 設定，通常升級到 16.5，再把指令裡的 `--webpack` 拿掉就可以了。

有自訂設定的話也不用急，Next.js 16 會維護到 2028 年底。

### [Announcing TypeScript 7.1](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1/)

*Microsoft · Daniel Rosenwasser*

TypeScript 7.1 又變快了。官方拿五個專案跟 7.0 比較，時間少了 17% 到 54%，記憶體少了 27% 到 49%。

這一版還多了 content mapper，讓 `tsc` 可以檢查 `.vue`、`.svelte` 這類不是 TypeScript 的檔案。各個框架的支援進度不一樣，有些還在預覽版。

升級的時候要注意，部分條件型別的檢查變嚴格了，可能會多出一些新的錯誤。

## 值得關注的新東西

### [Cloudflare Impact Report 2026](https://cfl.re/impact-report-2026)

*Cloudflare*

這份年度報告有 51 頁，大部分在講公益成果，最值得看的是第 26 頁的流量數據。

現在 Cloudflare 上的網頁請求，大約每五個就有三個來自機器人。從 1 月到 11 月，機器人的請求多了 93.7%，真人多了 27.2%。

機器人來的目的也變了。11 月占比最高的是搜尋，有 18.5%，超過訓練 AI 的 17.5%。

Cloudflare 也在推兩個給網站用的標準。Web Bot Auth 讓爬蟲用加密簽章證明自己是誰，AI Preferences 則是在 robots.txt 裡分開標示，內容能不能拿去搜尋、訓練，或是給 agent 即時讀取。

不過，整份報告只有溫室氣體排放經過外部驗證，其他數字都是 Cloudflare 自己的統計，參考就好。

## 心態與生活

### [What Is a Manager For?](https://kore-nordmann.de/blog/what_is_a_manager_for.html)

*Kore Nordmann*

作者推薦一位沒當過主管的同事接下職位，對方請作者指導，作者才開始認真想，主管到底要做什麼。

作者的答案有三個：排除阻礙、說明工作為什麼重要，以及幫成員安排成長的條件。

最常見的阻礙，是沒有人覺得自己有資格做決定。等一個人慢慢鼓起勇氣，團隊可能會耗掉一週，主管來決定只要一分鐘。如果決定錯了，主管要在大家面前說，這是我的責任。

比較特別的是，作者認為主管通常不該親自當教練。你決定對方的薪水和升遷，對方很難跟你坦白自己不擅長什麼。

### [3-2-1：關於好奇心、意外的禮物，以及怎麼過好生活](https://jamesclear.com/3-2-1/december-24-2026)

*James Clear*

James Clear 這一期談到，人生沒辦法完全規劃。

如果覺得每一步都很吃力，可以先把視野放寬，看看有什麼機會正自然地靠近你，不用硬逼事情發生。

他在最後引用了小說《Middlemarch》裡的一個問題，很適合放在年底想一想。

> 如果不是為了讓彼此的日子好過一點，我們活著是為了什麼？

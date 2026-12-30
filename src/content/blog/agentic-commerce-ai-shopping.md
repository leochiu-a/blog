---
title: "Agentic Commerce 是趨勢嗎？有多少人會讓 AI 幫忙下單"
subtitle: "大家都用 AI 挑商品，但很少人讓它付錢"
description: "Agentic commerce 是讓 AI agent 幫你找商品、比價，再直接下單。2026 年 Q3，agent 下的單估計只佔美國電商訂單的 0.68%。這篇整理 OpenAI 為什麼收掉 Instant Checkout、Google 怎麼推 UCP、Amazon 和 Walmart 各自的做法，還有 agent 買錯該誰負責。"
datetime: "2026-12-27"
updated: "2026-12-30"
readTime: "10 min"
category: "professional"
tags: ["Agentic Commerce", "UCP", "ACP", "電商", "AI Agent"]
ogImage: "/blog-images/agentic-commerce-ai-shopping-hero.webp"
---

<Figure src="/blog-images/agentic-commerce-ai-shopping-hero.webp" alt="線條插畫，白底配橘色點綴。左邊一個機器人站在長桌後面，手上舉著一包商品，桌上擺滿球鞋、背包、雨傘、安全帽、水壺和紙箱。右邊一個人坐在椅子上抱著胸，皺眉看著機器人，腿上放著一個扣起來的橘色零錢包。" width={2720} height={1530} hero />

2026 年 9 月到 12 月，Meta 推出會幫你買東西的 Muse，Anthropic 推出 Claude Duet，Walmart 允許外部 agent 進來使用，Google 上線 Universal Cart，TikTok 推 Buy Direct，Shopify 用 [WebMCP](/blog/chrome-built-in-ai-and-webmcp/) 讓瀏覽器裡的 agent 可以直接操作結帳頁，OpenAI 也推出了 ChatGPT Wallet。

幾乎每週都有一家大公司宣布 Agentic Commerce 的新東西。

可是 Q3 的財報會議上，多家公司有提到 agent 下的單少得有點可憐。

Uber 萬聖節那一週處理了大約 3.2 億趟行程和訂單，但是 agent 叫車只有 4 趟。DoorDash 的 CEO 也說，外部 agent 到現在總共只在他們那裡下了幾百張單。

到了黑色星期五購物旺季，金流公司 Adyen 處理的交易裡，agent 完成的還是不到 0.5%。

>> 為什麼有了基礎建設，但是真的用 agent 付款的人卻很少？

這篇整理到 2026 年 12 月底為止：

- Agentic Commerce 是什麼？
- agent 交易的現況
- 大公司做了哪些 Agentic Commerce 的策略？
- Agentic Commerce 現在卡在哪裡？

---

## Agentic Commerce 是什麼？

Agentic commerce 就是讓 AI agent 幫你找商品、比價，甚至直接下單。

[Stripe](https://stripe.com/guides/agentic-commerce) 的定義比較寬，agent 幫你找商品、比價就算，不一定要幫你買。

[Visa](https://corporate.visa.com/en/sites/visa-perspectives/innovation/what-is-agentic-commerce.html) 的定義是 agent 除了找商品、比價，還要能在你設定的規則內幫你付款。

這篇文章看的是「真正有付款的 agent」，如果只是在 ChatGPT 裡找到商品，再自己到商家網站付錢，我會放到後面的「AI 導流」講。

---

## Agentic commerce 交易量有多少？

Visa、Mastercard、Stripe、Google、OpenAI 都沒有公布 agent 實際完成了多少錢的交易，能參考的只有幾份調查、商家回報，和少數平台在財報會議上透露的數字。

### 多數人只用 AI 做功課，真的讓它付錢的不到 1%

| 指標                     | 佔比               | 來源                                                                                                 |
| ---------------------- | ---------------- | -------------------------------------------------------------------------------------------------- |
| 美國網購者用 AI 研究商品         | 62.3%            | SEO 行銷公司 [First Page Sage](https://firstpagesage.com/seo-blog/agentic-commerce-statistics/)，5212 人 |
| 曾讓 agent 完成結帳          | 7.9%             | 同上                                                                                                 |
| agent 完成的訂單佔美國電商訂單（Q3） | 0.68%，Q2 是 0.27% | 同上，46 個品牌的訂單資料推算                                                                                   |
| 英美商家交易裡有 agent 參與的比例   | 約 3%             | 金流服務商 Checkout.com，商家自己回報                                                                          |

最後的 0.68% 和 3% 看起來差很多，其實是因為看得角度不同，前者只算 agent 真的按下結帳的單，後者是商家體感上「有被 agent 碰過」的交易，像是幫用戶比價或 AI 導流，最後還是由人自己付款，都被算進去「有被 agent 碰過」的交易。

不管用哪個方向看，目前 **agent 還停留在幫人做功課的階段，真正讓 agent 付款的少之又少。**

根據 [commercetools 整理的 Visa 調查](https://commercetools.com/blog/agentic-commerce-stats-enterprise-guide)，56% 的消費者願意讓 agent 搜尋、比價，願意讓它碰付款資料的不到 40%。

### 也幾乎沒人用 agent 叫 Uber Eats 跟 Uber

DoorDash 是美國最大的外送平台，光是 Q3 就處理了 9.93 億張訂單，而且外送這種重複、高頻的購買，本來應該是 agent 最好發揮的場景。但 CEO Tony Xu 在 Q3 財報會議上說，Meta Muse 這類外部 agent 到現在總共只在 DoorDash 下了[幾百張單](https://techcrunch.com/?p=3183579)。

Uber 在 11 月 4 日的 [Q3 財報會議](https://s23.q4cdn.com/407969754/files/doc_events/2026/Nov/04/Uber-Q3-Earnings-Call-Transcript.pdf)上給了更細的數字，這也是 Uber 第一次公布外部 agent 在平台上的量。萬聖節那一週是 Uber 10 月最忙的一週，Uber 和 Uber Eats 合計處理了大約 3.2 億趟行程和訂單，其中外部 AI agent 叫的車只有 4 趟，Uber Eats 訂單約 500 張。

CEO Dara Khosrowshahi 形容目前的進展非常早期、非常有限，他也提到，**在 Uber app 裡叫一趟車大約 50 秒，重新點一次餐大約 90 秒，agent 目前還幫用戶省不了多少時間。**

### 黑色星期五，agent 訂單還是不到 1%

黑色星期五到網路星期一是美國電商最忙的四天，也是 Muse 這類 agent 上線後遇到的第一個購物旺季。

Adyen [告訴 CNBC](https://www.cnbc.com/2026/12/03/black-friday-ai-agent-sales.html)，這段期間平台上的交易只有不到 0.5% 是 agent 完成的，對電商來說「barely a blip」。

電商數據公司 Triple Whale 的數字更低，它追蹤的 Shopify 品牌在這四天有 3,511 萬張訂單，[agent 只下了 5,708 張](https://nohacks.co/blog/ai-black-friday-2026)，大約每 6,150 張才有 1 張。

<Figure src="/blog-images/agentic-commerce-ai-shopping-black-friday.webp" alt="點陣圖，標題是黑五到網路星期一，每 6,150 張訂單大約只有 1 張來自 agent。6,150 個點代表訂單，其中只有一個橘點是 agent 下的訂單。" width={1800} height={876} caption="資料來源：Triple Whale 追蹤的 Shopify 品牌，2026 年 11 月 27 日到 30 日" />

[Salesforce](https://www.salesforce.com/news/press-releases/2026/12/03/cyber-week-results-2026/) 說，11 月 24 日到 30 日這一週，AI 和 agent 影響了全球 775 億美元的線上消費，將近四分之一。這個數字算的是「受 AI 影響」的消費，不是 agent 下的單，所以才會跟 Adyen 差這麼多。

### 但是使用 agent 結帳的成長率很快

做電商詐欺防範的 [Forter](https://ai.forter.com/agentic-bfcm) 看得到很多商家的訂單，在它的資料裡，2026 年購物旺季的 agent 訂單是去年同期的 205 倍。Meta Muse 第一次出現的那一週，agent 訂單也比前一個月多了 229%。

拉近一點看，12 月下旬的 agent 訂單是 9 月底的 5.3 倍。不過 Claude Duet 這些新的 agent 是中途才加進來統計的，所以這個倍數有一部分是新 agent 上線帶來的。

另外，雖然協定上線好幾個月了，多數 agent 訂單還是在商家的網頁上完成的。12 月中那一週有 86% 走商家自己的網頁，只有 14% 走 UCP、ACP 這類協定，9 月底走網頁的比例還只有 63%。

<Figure src="/blog-images/agentic-commerce-ai-shopping-page-vs-protocol.webp" alt="長條圖，標題是 agent 訂單在哪裡完成結帳。9 月底有 63% 在商家網頁完成，12 月中增加到 86%，走協定的剩 14%。" width={1800} height={606} caption="資料來源：Forter 商家網路，2026 年 9 月 28 日和 12 月 14 日當週" />

Stripe 總裁 John Collison 說 Stripe 上的 agent 交易從 9 月開始「started going vertical」，Mastercard 也說每週都成長得很快，但我們不知道實際上成長多少。

agent 訂單長得很快，但基數很小，佔比還是不到 1%，這個速度能不能產生複利效應，還要再觀察幾個季度。

### AI 導流也許才是主流？

[Adobe Analytics](https://techcrunch.com/2026/04/16/ai-traffic-to-us-retailers-rose-393-in-q1-and-its-boosting-their-revenue-too/) 統計的是美國零售網站從 AI 導過來的流量，也就是使用者在 ChatGPT、Gemini 裡點連結到商家網站，再自己下單。

| 時間 | AI 導流年增 | 轉換率和非 AI 流量比 |
|---|---|---|
| 2026 年 3 月 | 393%（Q1） | 高 42% |
| 2026 年 5 月 | 138% | 高 54% |
| 2026 年 7 月 | 62% | 高 60% |
| 2026 年網路星期一（11 月 30 日） | [91%](https://news.adobe.com/news/2026/12/us-cyber-monday-hits-record) | 高 72% |

2025 年 3 月，AI 導過來的流量轉換率還比一般流量低 38%，到了 2026 年的網路星期一，反過來高出 72%。

所以投資在 AI 導流，目前的狀況來說也許比 Agentic Commerce 更值得投入資源下去做，可以等各家大廠都實驗過一輪之後再進場也不遲。

---

## Google 加碼、OpenAI 換方向：Universal Cart 與 ChatGPT 結帳

### OpenAI 為什麼收掉 ChatGPT 的 Instant Checkout

OpenAI 和 Stripe 在 2025 年 9 月推出 Instant Checkout 和 ACP（Agentic Commerce Protocol），讓使用者在 ChatGPT 對話裡直接買 Etsy、Shopify 的商品。2026 年 3 月，OpenAI [縮減了這個功能](https://techround.co.uk/news/%E2%81%A0openai-scales-instant-checkout-feature-commerce/)，改成到商家的 app 或網站完成購買，官方說法是初版不夠彈性。

報導提到的原因大致有三個：

- 商家不買單，Forrester 統計到 2026 年 2 月，上線的 Shopify 商家大約只有 30 家，接上的商家也不滿意，庫存不即時，會員點數、優惠活動、合併訂單都不同步，客戶關係還被平台拿走
- 使用者會在 ChatGPT 裡研究商品，但不在裡面結帳，轉換率低
- 詐欺防範和消費爭議處理的營運成本很高，OpenAI 自己也有提到這點

業界後來把這個轉變稱為 [discover in AI, buy on site](https://www.digitalapplied.com/blog/ai-agentic-commerce-discover-in-ai-buy-on-site-2026)，在 AI 裡發現商品，回自己的網站買。

OpenAI 收掉的只是 ChatGPT 裡的結帳介面，ACP 還是有在持續更新，Walmart、Target 這些零售商還是透過它把商品資料送進 ChatGPT。

結帳這一塊，OpenAI 後來換了一個做法。Visa 6 月、Mastercard 11 月陸續公布和 OpenAI 的[合作](https://thepaypers.com/payments/news/mastercard-partners-with-openai-on-agent-pay-and-ai-transformation)，11 月 13 日 OpenAI 推出 [ChatGPT Wallet](https://openai.com/index/introducing-chatgpt-wallet/)，先開放給美國的付費用戶。agent 到商家原本的結帳頁付款，每一筆都要使用者用 Face ID 或指紋核准，商家和 agent 都看不到卡號。

跟 Instant Checkout 比起來，商家不用另外對接，結帳也留在商家那邊。不過 12 月下旬，OpenAI 的[說明頁](https://help.openai.com/en/articles/20001654-making-purchases-with-chatgpt-wallet)寫著 Wallet 暫時無法使用，客服說是第三方服務商出了問題，還沒公布什麼時候恢復。

<Figure src="/blog-images/agentic-commerce-ai-shopping-openai-checkout.webp" alt="兩排流程圖。上排 Instant Checkout：選商品、在 ChatGPT 裡結帳、商家收到訂單，商家要先對接。下排 ChatGPT Wallet：選商品、到商家的結帳頁、用 Face ID 核准、商家收到訂單。" width={1800} height={796} />

### Google 一路加功能，但留了退路

Google 從 2025 年 11 月的 agentic checkout 開始，1 月和 Shopify、Walmart、Target 等一起發表 [UCP（Universal Commerce Protocol）](https://ucp.dev/specification/overview/)，10 月 15 日在美國上線 [Universal Cart](https://blog.google/products-and-platforms/products/shopping/universal-cart-launch/)。

不同商家的商品可以放進同一個購物車，可以在 Google 裡用 Google Pay 付，也可以整車送回商家網站付。Google 的母公司 Alphabet 在 Q3 財報會議上說，UCP 已經讓「數十萬個品牌」可以直接結帳。

但 Google 廣告與商務部門的負責人 Vidhya Srinivasan，在 agentic checkout [發表前的簡報](https://techcrunch.com/2025/11/13/google-expands-ai-shopping-with-conversational-search-agentic-checkout-and-an-ai-that-calls-stores-for-you/)上說，他們想保留購物好玩的部分：

> we want to hold on to all the fun parts of shopping, like the browsing, like the serendipitous discovery

被問到 agent 購物 2026 年會不會成為主流時，她的[回答](https://ppc.land/googles-ads-chief-reveals-when-agentic-commerce-actually-gets-personal/)也很保守，認為基礎建設還在鋪，今年大概是「more noise」。

從產品設計也看得出 Google 留了退路，Shopify 商家的原生結帳[預設開啟，但可以關掉](https://searchengineland.com/google-opens-native-ai-checkout-shopify-merchants-490407)，關掉之後商品一樣會出現在 AI 介面裡，使用者會被導回商店網站付款。不管在哪裡結帳，賣方都還是商家，訂單、退款和客服也是商家在處理。

---

## Amazon 和 Walmart 怎麼面對 AI 購物 agent

Amazon 和 Walmart 是美國最大的兩家零售商，面對外部 agent 的選擇剛好相反。

<Figure src="/blog-images/agentic-commerce-ai-shopping-amazon-vs-walmart.webp" alt="對照圖。Amazon 擋下 ChatGPT 和 Muse，自己的 Alexa for Shopping 可以到其他零售商的網站下單。Walmart 讓外部 agent 進來，一般 agent 每次結帳都要本人確認，Agent Gateway 成員可以在用戶設定的範圍內自動結帳。" width={1800} height={1084} />

### Amazon 讓自己的 agent 出得去，別人的進不來

Amazon 5 月把 Rufus 改名為 Alexa for Shopping，裡面的「Buy for Me」可以替用戶到其他零售商的網站下單。

反過來，外部 agent 一律擋掉。ChatGPT 被擋了，Meta 的 Muse 從 9 月 20 日開始也被擋。Amazon 還告了 Perplexity 的 Comet 瀏覽器，3 月拿到初步禁制令，8 月被法院推翻。根據報導，法院認為 agent 照使用者的指示操作，就等於是使用者本人在存取網站。

11 月 30 日，地方法院照這個見解[駁回了桌面版 Comet 的部分指控](https://www.yahoo.com/news/politics/articles/perplexity-cant-shake-amazon-wargames-195700352.html)，但 iOS 版的部分要繼續審。Amazon 主張 iOS 版是由 Perplexity 的雲端伺服器直接連到 Amazon，不是使用者自己的瀏覽器。

Amazon 執行長 Andy Jassy 在 Q3 財報會議上說，Alexa for Shopping 會是用戶在 Amazon 上主要用的購物 agent。

### Walmart 允許外部 agent

Walmart 10 月 21 日對外部 agent 開放 walmart.com 和旗下的會員制量販 Sam's Club，同時公布了 [Agentic Access Terms](https://www.walmart.com/help/article/walmart-agentic-access-terms/d048fc229d7549738d7c05a4317e24d7)。

它把 agent 分成兩個等級：

| | 一般 agent | Agent Gateway 成員 |
|---|---|---|
| 怎麼進來 | 像人一樣用網站或 app | 註冊後拿到 Agent Credential |
| 結帳 | 每次都要本人確認 | 可以在用戶設定的金額、品類範圍內自動結帳 |
| 付款資料 | — | 用簽章的 mandate 和短效 token，agent 看不到卡號 |
| 目前狀態 | 開放 | 邀請制 beta |

他們公布的規則是，agent 要表明自己是 agent，說清楚背後是哪家公司，不能假裝是人，Walmart 的資料也只能拿來完成這次購物，不能拿去訓練模型或投廣告。

以及 agent 在授權範圍內買的東西，算用戶自己買的。如果 agent 爬資料、亂下單或給錯資訊，**就由開發 agent 的公司負責**。

11 月 23 日，Agent Gateway [開放給第一個 agent，也就是 Meta 的 Muse](https://www.agentic-commerce.sh/en/news/walmart-muse-agent-gateway/)，目前是美國的小規模 beta。用戶第一次讓 Muse 買東西時，會在 Walmart 帳號裡建立一份 Agent Profile，設定消費上限，預設還是每一筆都要核准。

---

## 會幫你買東西的個人 AI agent：Meta Muse 與 Claude Duet

讓一般人真的有個 agent 可以幫忙買東西的，是 Meta 和 Anthropic。

Meta 的 Muse 9 月 8 日上線，結帳透過 [Stripe Link](https://stripe.com/newsroom/news/stripe-helps-meta-muse-shop-with-link)，每筆用一次性虛擬卡。Zuckerberg 在財報會議上說，美國和加拿大已經有超過 1,000 萬人設定了 Muse，12 月 7 日也[開放到歐盟](https://about.fb.com/news/2026/12/meet-muse-your-personal-ai-agent-now-in-the-eu/)。Muse 也是被擋最多的 agent，Amazon 封鎖它，資安和 CDN 業者 Akamai 會把它的流量標成疑似 agent。

Anthropic 的 Claude Duet 10 月 21 日推出研究預覽，12 月 10 日[正式開放](https://claude.com/resources/articles/claude-duet-waitlist-lifted)給 150 多個國家的付費用戶，歐洲經濟區、英國和瑞士除外。

購物功能開放的範圍小很多，Stripe Link 只支援美國、巴西、加拿大、日本、墨西哥和新加坡，Shop Pay 只支援美國，[台灣不在名單上](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet)。每筆都要用戶核准，付款用的一次性卡只能在那個商家、那個金額使用。即使用戶同意，它也不能交易證券或轉帳。

---

## Agentic commerce 卡在哪裡

### 在對話框裡買東西還不夠順

前面提到 Uber 說重新點一次餐大約 90 秒，agent 還幫用戶省不了多少時間，我覺得有一部分是介面的問題。如果 agent 只能用文字回覆，光是確認日期、規格和數量，就要來回問好幾次。

Google 在 2025 年 12 月發表 [A2UI](https://developers.googleblog.com/en/introducing-a2ui-an-open-project-for-agent-driven-interfaces/) 時拿訂餐廳舉例，說這樣一來一回可能「slow and inefficient」，建議 agent 直接給一個表單，裡面有日期、時間選擇器和送出按鈕。

<Figure src="/blog-images/agentic-commerce-ai-shopping-chat-vs-form.webp" alt="對照圖。左邊只用文字，agent 依序問要訂哪一天、幾點、幾位，使用者一題一題回答。右邊直接給一張表單，日期、時間、人數一次填完，按下訂位。" width={1800} height={908} />

[Shopify](https://shopify.engineering/mcp-ui-breaking-the-text-wall) 也提過，買東西只靠文字不夠，使用者要看不同角度的圖片、點選顏色，選了尺寸之後，能選的顏色也可能跟著變。所以他們做了一個原型，讓 agent 在對話裡顯示可以直接操作的商品卡片。

到了結帳這一步，UCP 的 [Embedded Checkout](https://ucp.dev/specification/shopping/checkout/embedded/) 可以把商家自己的結帳畫面嵌進 agent 的介面，使用者不用離開對話，看到的還是商家做的結帳頁。

讓 agent 產生畫面的做法現在分成好幾派，我在 [Instagram 的這篇貼文](https://www.instagram.com/p/DhSXXOek8yc/)比較過 AG-UI、A2UI、json-render 和 MCP Apps，MCP Apps 的實際畫面可以看[後台 MCP 那篇文章](/blog/admin-panel-mcp-and-webmcp/)。不過就算畫面補齊了，agent 還是要比使用者自己打開 app 更省事，大家才有理由換過去。

### agent 買錯誰負責

協定、agent 身分驗證、瀏覽器裡的結帳工具，這些技術底層大致都已經完備。

付款這段也是，Visa 讓 agent 用簽章證明自己是誰，Mastercard 的 token 綁定了 agent、商家範圍和使用者同意的條件，Stripe 讓 agent 拿不到卡號也能付款。

但 agent 買錯的時候誰要負責，到現在還沒有答案。

美國支付產業媒體 PYMNTS 做過一份商家調查，93% 的商家認為 agent 買錯時，應該由做 agent 的公司承擔損失，但目前沒有一家 AI 公司主動說要扛。

已經有幾家開始處理責任歸屬。Walmart 用合約把責任寫給 agent 業者，美國運通 4 月宣布要推出 Agent Purchase Protection，但 CEO 在 [10 月的財報會議](https://finance.yahoo.com/markets/stocks/articles/amex-axp-q3-2026-earnings-155804261.html)上說還在開發。美國銀行、ING 等六家歐美大銀行也一起發表了 agent 購物的共同原則。

責任還沒講清楚，各家的設計就都很保守，而且長得很像。

預設每一筆都要本人確認，只有註冊過、有額度上限的 agent 才能自己結帳。Walmart 的兩級、Mastercard 的 token 範圍、Duet 和 ChatGPT Wallet 的單筆核准、Shopify 的「總價變了要重問」，其實都是同一個模式。

美國聯準會的一位理事 9 月演講時，把 agent 購物分成兩種。

一種是 agent 幫忙找、幫忙比，最後由買家自己決定、自己付錢。另一種是買家直接授權 agent 去買、去付。

現在絕大部分還是第一種，在責任歸屬有答案之前，大概也會一直是第一種。

---

## Agentic commerce 的未來展望

- Walmart 的 Agent Gateway 什麼時候開放給 Muse 以外的 agent，用戶又會不會願意放寬「每筆都要核准」的預設
- ChatGPT Wallet 恢復之後，會不會開放給更多國家
- 美國運通的保障方案什麼時候真的上線，誰先出錢賠 agent 買錯的訂單，很可能會決定使用者敢不敢放手
- Amazon 和 Perplexity 的官司還在打，接下來要看在雲端執行的 agent，法院會歸因給誰

回到標題的問題，我覺得讓 AI 幫你下單是趨勢，但能不能成為主流，需要觀察。

Forter 看到的 agent 訂單是去年旺季的 205 倍，大公司的協定、付款和結帳工具也大多上線了。但到 2026 年 12 月，多數人還是讓 AI 幫忙找、自己付錢，要等 agent 用起來真的比自己買省事，出錯時也有人賠，使用者才比較可能放手讓它結帳。

---

## Reference

**協定規格**

- [UCP Specification Overview](https://ucp.dev/specification/overview/)
- [UCP Embedded Checkout](https://ucp.dev/specification/shopping/checkout/embedded/)

**官方公告與平台文件**

- [Stripe：Guide to agentic commerce](https://stripe.com/guides/agentic-commerce)
- [Visa：What is Agentic Commerce?](https://corporate.visa.com/en/sites/visa-perspectives/innovation/what-is-agentic-commerce.html)
- [Google：Universal Cart launch](https://blog.google/products-and-platforms/products/shopping/universal-cart-launch/)
- [Walmart：Making It Possible for Agents to Shop on Behalf of Customers](https://corporate.walmart.com/news/2026/10/Making-It-Possible-for-Agents-to-Shop-on-Behalf-of-Customers)
- [Walmart Agentic Access Terms](https://www.walmart.com/help/article/walmart-agentic-access-terms/d048fc229d7549738d7c05a4317e24d7)
- [OpenAI：Powering Product Discovery in ChatGPT](https://openai.com/index/powering-product-discovery-in-chatgpt/)
- [Google：Introducing A2UI](https://developers.googleblog.com/en/introducing-a2ui-an-open-project-for-agent-driven-interfaces/)
- [Shopify：MCP UI, Breaking the text wall](https://shopify.engineering/mcp-ui-breaking-the-text-wall)
- [OpenAI：Introducing ChatGPT Wallet](https://openai.com/index/introducing-chatgpt-wallet/)
- [Meta：Meet Muse, now in the EU](https://about.fb.com/news/2026/12/meet-muse-your-personal-ai-agent-now-in-the-eu/)
- [Anthropic：Claude Duet waitlist lifted](https://claude.com/resources/articles/claude-duet-waitlist-lifted)
- [Claude Help Center：Get started with Claude Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet)
- [Stripe：Stripe helps Meta Muse shop with Link](https://stripe.com/newsroom/news/stripe-helps-meta-muse-shop-with-link)

**財報會議**

- [Alphabet Q3 2026 earnings call transcript](https://www.fool.com/earnings/call-transcripts/2026/10/29/alphabet-googl-q3-2026-earnings-call-transcript/)
- [Amazon Q3 2026 earnings call transcript](https://www.fool.com/earnings/call-transcripts/2026/10/30/amazon-amzn-q3-2026-earnings-call-transcript/)
- [Uber Q3 2026 earnings call transcript](https://s23.q4cdn.com/407969754/files/doc_events/2026/Nov/04/Uber-Q3-Earnings-Call-Transcript.pdf)
- [American Express Q3 2026 earnings call transcript](https://finance.yahoo.com/markets/stocks/articles/amex-axp-q3-2026-earnings-155804261.html)
- [Mastercard Q3 2026 earnings call transcript](https://singjupost.com/mastercard-inc-ma-q3-2026-earnings-call-transcript/)

**數據**

- [First Page Sage：Agentic Commerce Statistics](https://firstpagesage.com/seo-blog/agentic-commerce-statistics/)
- [commercetools：Agentic Commerce Stats 2026](https://commercetools.com/blog/agentic-commerce-stats-enterprise-guide)
- [Forter：Agentic commerce, peak season 2026](https://ai.forter.com/agentic-bfcm)
- [Adobe：US Cyber Monday hits record](https://news.adobe.com/news/2026/12/us-cyber-monday-hits-record)
- [Salesforce：Cyber Week results 2026](https://www.salesforce.com/news/press-releases/2026/12/03/cyber-week-results-2026/)
- [No Hacks：AI on Black Friday 2026（Triple Whale 數據）](https://nohacks.co/blog/ai-black-friday-2026)
- [TechCrunch：AI traffic to US retailers rose 393% in Q1](https://techcrunch.com/2026/04/16/ai-traffic-to-us-retailers-rose-393-in-q1-and-its-boosting-their-revenue-too/)
- [Juniper Research：Agentic Commerce Market Report](https://www.juniperresearch.com/research/fintech-payments/ecommerce/agentic-commerce-research-report/)

**報導與分析**

- [TechRound：OpenAI Scales Back On Instant Checkout](https://techround.co.uk/news/%E2%81%A0openai-scales-instant-checkout-feature-commerce/)
- [Digital Applied：Why AI Checkout Stalled: Discover in AI, Buy on Site](https://www.digitalapplied.com/blog/ai-agentic-commerce-discover-in-ai-buy-on-site-2026)
- [TechCrunch：Google augments AI shopping with agentic checkout](https://techcrunch.com/2025/11/13/google-expands-ai-shopping-with-conversational-search-agentic-checkout-and-an-ai-that-calls-stores-for-you/)
- [PPC Land：Google's ads chief reveals when agentic commerce actually gets personal](https://ppc.land/googles-ads-chief-reveals-when-agentic-commerce-actually-gets-personal/)
- [eMarketer：Google expands push into agentic shopping with Universal Cart](https://www.emarketer.com/content/google-expands-push-agentic-shopping-with-universal-cart)
- [Search Engine Land：Google opens native AI checkout to Shopify merchants](https://searchengineland.com/google-opens-native-ai-checkout-shopify-merchants-490407)
- [TechCrunch：DoorDash has seen only several hundred orders from AI agents](https://techcrunch.com/?p=3183579)
- [The AI Insider：Uber reports just four AI agent-booked rides in its busiest week](https://theaiinsider.tech/2026/11/06/uber-reports-just-four-ai-agent-booked-rides-in-its-busiest-week-as-agentic-commerce-struggles-to-gain-traction/)
- [CNBC：AI shopping agents and Black Friday sales](https://www.cnbc.com/2026/12/03/black-friday-ai-agent-sales.html)
- [Agentic Commerce：Walmart opens Agent Gateway to Muse](https://www.agentic-commerce.sh/en/news/walmart-muse-agent-gateway/)
- [MediaPost：Perplexity can't shake Amazon claims](https://www.yahoo.com/news/politics/articles/perplexity-cant-shake-amazon-wargames-195700352.html)
- [The Paypers：Mastercard partners with OpenAI](https://thepaypers.com/payments/news/mastercard-partners-with-openai-on-agent-pay-and-ai-transformation)
- [GeekWire：Judge blocks Perplexity's AI bot from shopping on Amazon](https://www.geekwire.com/2026/judge-blocks-perplexitys-ai-bot-from-shopping-on-amazon-in-early-test-of-agentic-commerce/)
- [eWeek：Perplexity keeps its AI shopping agent on Amazon](https://www.eweek.com/news/perplexity-ai-shopping-agent-returns-amazon/)
- [Payments Dive：Stripe agentic commerce revs up](https://www.paymentsdive.com/news/stripe-agentic-commerce-revs-up/833109/)
- [FinTech Weekly：Agentic commerce had its biggest launch month](https://www.fintechweekly.com/magazine/articles/agentic-commerce-launch-month-liability-risk-2026)
- [The Agentic Web：News of the week, 26 Oct – 1 Nov](https://rankly.substack.com/p/26-oct1-nov-news-of-the-week)

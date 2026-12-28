---
name: blog-hero-image
description: Make a post's cover image with Gemini in Chrome, save it as `public/blog-images/<slug>-hero.webp`, and wire it in as both the `ogImage` and the `<Figure … hero />` at the top of the post. Use when Leo says things like "幫這篇做 og image", "生封面圖", "去 chrome gemini 生圖", "做 hero 圖", or a post is missing its `ogImage`. Requires Codex in Chrome signed in to Leo's Gemini, and `cwebp`.
---

# Cover image from Gemini

Every recent post opens with the same kind of picture: black line art on white
with orange accents, 16:9, used twice — as the social card (`ogImage`) and
as the hero figure above the first paragraph. Gemini draws them
from the prompt below, which holds the whole style, so edit it here to change the
look.

## 1. Read the post

Get the slug, `title`, `subtitle` and current `ogImage` from
`src/content/blog/<slug>.md` (or `src/content/newsletter/`). If the post already
has a hero `<Figure>`, ask before replacing it.

## 2. Generate in Gemini

Use Codex in Chrome (not the built-in browser — Gemini is signed in there).

- Open `https://gemini.google.com/image` in a new tab. It is a plain chat with
  Images mode already on.
- Fill `<title>` and `<subtitle>` into this prompt and leave the rest as it is:

```text
幫我畫一張部落格文章的橫式 16:9 封面插畫。

文章：<title>。<subtitle>。

先把文章的核心概念轉成一個日常生活裡的小故事，再畫出來。畫之前先寫清楚：
1. 角色：一到兩個（人，或人和一個可愛的機器人），各自在做什麼、臉上是什麼表情、彼此之間有什麼互動或張力。
2. 道具：五到八樣看一眼就認得的日常物品，每一樣都和故事有關。
3. 場所：一個具體的地方。

Style: Minimalist flat vector illustration, modern hand-drawn line art with friendly rounded shapes. Bold black outlines, solid black for hair and trousers. Clean white background.
Color: black, white and one orange family only: vibrant orange plus a soft light tint of the same orange. Large surfaces (a tabletop, a counter, a rug) use the light tint, flat with no wood grain. Vibrant orange is kept for edges and small accents repeated across the props. No other hues.
Framing: medium shot, seen from slightly above. The characters are large, their faces and expressions clearly visible, turned toward each other or toward what they are doing. Foreground objects overlap and some are cropped by the frame edges, so the viewer feels inside the scene. Background is only a few light details. Not a distant isometric diagram, no platforms or floating stages.
No text, letters, numbers, symbols, arrows, labels or charts anywhere. Papers, packages and screens are blank or show only solid geometric blocks.
```

- The story is what makes a cover work: characters who react to each other, seen
  up close. `agentic-commerce-ai-shopping-hero.webp` is the look to aim for. An
  earlier prompt asked for a one-line scene, lots of white space and orange on at
  most three objects, and gave distant, lifeless diagrams.
- Keep it a direct request for a picture. An earlier version opened with a role
  ("你是 AI 繪圖指令專家") and described the "繪圖後台指令"; Gemini answered it
  twice with "我只是一个文本 AI" and drew nothing.
- Enter the prompt in one go with `javascript_tool`: focus the
  `[contenteditable=true]` box and call
  `document.execCommand('insertText', false, prompt)`. The `type` action presses
  Enter at each line break and sends it early. Then click "Send message".
- It takes about 30–40 s. The reply explains the scene, then shows the image.
- Check the image for stray arrows, symbols or text, faces without features, and
  one saturated orange area that outshines the characters. Those are the usual
  misses.
- Zoom-screenshot the image (`save_to_disk: true`) and show Leo, with one line on
  what the scene stands for and any miss you saw. **Ask before downloading** — he
  may want another. For that, reply in the same chat: "重新生成一張", or better,
  with a concrete metaphor ("再一張，用這個比喻：…"). For a small fix, name the one
  change and ask for the rest to stay ("把桌面改成淡橘色，其他全部保持不變");
  Gemini edits the same picture.

## 3. Download and convert

- Click "More options" (⋯) at the top right of the image, then "Download". Each
  image in the chat has its own menu, so pick the right one. The file lands in `~/Downloads/Gemini_Generated_Image_<id>.jpeg` (~2 MB).
  Pick it with `ls -t ~/Downloads | head`.
- Convert and remove the download:

```bash
cwebp -quiet -q 80 ~/Downloads/Gemini_Generated_Image_<id>.jpeg -o public/blog-images/<slug>-hero.webp
```

  Expect roughly 150–250 KB. Read the size with
  `sips -g pixelWidth -g pixelHeight`; the `<Figure>` in step 4 needs it.

## 4. Wire it into the post

Leo often has `/editor` open, and its autosave writes its own copy over edits
made to the file. Before editing, ask him to reload the editor (or close it).

- Frontmatter: `ogImage: "/blog-images/<slug>-hero.webp"`.
- First thing in the body (after any `import` lines), followed by a blank line:

```mdx
<Figure src="/blog-images/<slug>-hero.webp" alt="線條插畫，白底配橘色點綴。<what is in the picture, left to right>" width={<pixelWidth>} height={<pixelHeight>} hero />
```

  The alt describes what is drawn, not what it symbolises — see the hero lines
  in `popover-vs-dialog.md` and `review-score-and-conversion.md`.

## 5. Check it

- Start the `blog-dev` preview (port 7788) and open `/blog/<slug>/`. Drafts render
  in dev.
- Confirm `meta[property="og:image"]` points at the new file and fetching its path
  returns 200 `image/webp`, then screenshot the top of the post for Leo.
- Close the Chrome tab you opened.

Don't commit. The image usually goes in with the post's own commit, and Leo
decides when that is.

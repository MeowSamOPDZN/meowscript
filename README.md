---
license: mit
language: [en]
---

# MeowScript

Make a website the easy way. One line, one thing.

```text
title**Hello World!**
theme**pink**
center**yes**
heading**Hello World!**
text**I made this page in one minute.**
button**Click me | https://example.com**
```

That is a full web page. No brackets, no closing tags.
Learn the whole language in one hour.

## Try it

Playground and docs: https://meowscript-two.vercel.app

## Python

```bash
pip install meowscript
meow page.meow
```

That makes `page.html`. Or use it in code:

```python
from meowscript import compile
html, warnings = compile("heading**Hi**")
```

## JavaScript

```js
const { compile } = require("./meow.js");
const { html, warnings } = compile("heading**Hi**");
```

## Every word

| write | you get |
|---|---|
| `title**My Page**` | browser tab name |
| `heading**Hi**` | big heading |
| `sub**About**` | smaller heading |
| `text**Hello**` | paragraph, `*word*` is italic |
| `bold**Wow**` | bold paragraph |
| `small**note**` | small grey text |
| `quote**Be kind**` | quote |
| `code**print(1)**` | code box |
| `emoji**🚀**` | huge emoji |
| `list**a, b, c**` | bullet list |
| `numbered**a, b, c**` | number list |
| `button**Go \| https://x.com**` | button |
| `link**Site \| https://x.com**` | link |
| `image**url \| alt**` | picture |
| `video**youtube link**` | video |
| `card**Title \| text**` | card box |
| `theme**dark**` | light, dark, pink, blue, green, sunset |
| `bg**#111**` / `color**white**` | your own colours |
| `center**yes**` | everything in the middle |
| `line****` | line across |
| `space**big**` | empty space |
| `// note` | comment |

Files end with `.meow`.

Made by MeowSamOPDZN Studio. MIT license.

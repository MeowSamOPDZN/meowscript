---
license: mit
language: [en]
---

# MeowScript

Professional websites, easy words. One line, one thing.
Pick a template, add components, ship a site that rivals React pages -
in about 10 minutes of code.

```text
title**Flowboard**
template**saas**
nav**Flowboard | Features #features | Pricing #pricing | Try free #**
hero**Projects, finally simple | Boards, docs and goals in one calm place. | Start free | #**
feature**📋 Boards | Drag, drop, done**
feature**🎯 Goals | See progress live**
price**Pro ⭐ | ₹499/mo | Unlimited, Guests, Automations | Go Pro | #**
faq**Is it free? | Yes, forever free for small teams**
cta**Try it free | No card needed | Start now | #**
footer**Flowboard | Calm project planning | Pricing #pricing**
```

That is a full professional page: sticky glass nav, gradient hero,
feature grid, pricing, FAQ accordion, call-to-action and footer.
No brackets, no closing tags, no JavaScript to write.

## Templates

One word picks the whole look - colours, font, spacing, hero style:

| write | you get |
|---|---|
| `template**modal**` | modal.com look: black, green marquee banner, pill buttons, dot-art |
| `template**saas**` | clean light SaaS, indigo gradient |
| `template**landing**` | dark glowing AI landing page |
| `template**portfolio**` | minimal dark, big type, gold accent |
| `template**shop**` | warm store with product cards |
| `template**blog**` | calm serif reading page |
| `template**restaurant**` | dark, gold, elegant menu look |
| `template**app**` | bright blue app-download page |

Ready examples for every template are in `examples/` and in the playground.

## Try it

Playground with template picker: https://meowscript-two.vercel.app

## Python

```bash
pip install meowscript
meow page.meow
```

That makes `page.html`. Or use it in code:

```python
from meowscript import compile
html, warnings = compile("template**saas**\nhero**Hi | Yo | Go | #**")
```

## JavaScript

```js
const { compile } = require("./meow.js");
const { html, warnings } = compile("heading**Hi**");
```

## Every word

Parts split with `|`. Repeat a card-like line and they sit side by
side in a grid automatically.

| write | you get |
|---|---|
| `template**saas**` | pro look: modal, saas, landing, portfolio, shop, blog, restaurant, app |
| `nav**Logo \| Home # \| Pricing #p \| Start #**` | sticky nav, last link is the button |
| `banner**Sale live \| Shop \| #**` | scrolling marquee strip on top |
| `dotart**cube, layers, paw, blob**` | glowing green ascii dot-art grid (also circle, heart, star, wave) |
| `dotart**cube:Inference**` | dot-art with a mono label under it |
| `label**Inference**` | mono caps section label |
| `band**Big title \| Sub**` | left technical band heading |
| `terminal**zsh \| $ modal deploy**` | dark terminal panel |
| `chips**Qwen, Kimi**` | model / tag chips |
| `dash**Containers 108, GPU 94%**` | dashboard stat strip |
| `light**** ... end****` | pale light section band |
| `numrow**1 \| Title \| Text**` | numbered infra row |
| `update**Dec 2026 \| News \| About**` | update card, green wave |
| `bigcta**Ship it \| Sub \| Go \| #**` | huge closing CTA |
| `footcols**Product: A #, B #; Company: About #**` | footer link columns |
| `hero**Building blocks\\nfor ~production AI~ \| Sub \| Go \| # \| More \| #**` | `~word~` = accent colour, `\\n` = new line |
| `hero**Big \| Small \| Button \| # \| Second \| #**` | huge opening section |
| `badge**New**` | small pill label |
| `section**Title \| Subtitle**` | centred section heading |
| `feature**⚡ Fast \| Why**` | feature card (repeat = grid) |
| `card**Title \| Text \| Link \| #**` | card (repeat = grid) |
| `price**Pro ⭐ \| ₹499/mo \| All, Support \| Buy \| #**` | pricing card, ⭐ = popular |
| `stat**10k+ \| Users**` | big number row |
| `review**Best ever \| Sam \| Founder**` | 5-star review |
| `product**Shoes \| ₹999 \| image-url \| #**` | shop product + Buy |
| `team**Sam \| Founder \| 😊**` | person card |
| `step**Sign up \| One minute**` | numbered step |
| `faq**Question? \| Answer**` | tap-to-open FAQ |
| `tab**One \| Tab text**` | tabs |
| `gallery**image-url \| Caption**` | photo grid |
| `logos**Google, Meta, NASA**` | trusted-by row |
| `cta**Ready? \| Join today \| Start \| #**` | gradient call box |
| `form**Contact \| Name, Email, Message \| Send**` | form with thanks message |
| `newsletter**Join us \| Weekly email \| Join**` | email signup |
| `modal**Open \| Title \| Text \| Button \| #**` | popup window |
| `table**Plan, Price; Free, 0; Pro, 499**` | table, `;` = new row |
| `progress**Speed \| 92**` | progress bar |
| `countdown**2027-01-01**` | live countdown |
| `search**Search...**` | search that filters cards |
| `socials**GitHub https://github.com**` | social pills |
| `footer**Brand \| Tagline \| Home #**` | footer |
| `title**My Page**` / `desc**About it**` | tab name, Google description |
| `heading**Hi**` / `sub**About**` / `text**Hello**` | headings, paragraph (`*word*` italic) |
| `bold**Wow**` / `small**note**` / `quote**Be kind \| Sam**` | bold, small, quote |
| `code**print(1)**` / `emoji**🚀**` | code box, huge emoji |
| `list**a, b, c**` / `numbered**a, b, c**` | lists |
| `button**Go \| # \| white**` / `ghost**More \| # \| dark**` | pill buttons, white or dark |
| `nav**◆ Brand \| Home # \| Start #**` | nav with a logo mark, hamburger on mobile |
| `pill**yes**` | big pill buttons on any template |
| `image**url \| alt**` / `video**youtube link**` | picture, video |
| `theme**dark**` | light, dark, pink, blue, green, sunset |
| `accent**#ff6600**` / `bg**#111**` / `color**white**` | your colours |
| `font**poppins**` | inter, poppins, space, serif, round |
| `center**yes**` / `darkmode**yes**` | centre all, dark toggle |
| `line****` / `space**big**` / `// note` | line, space, comment |

## Fine control (for masters)

Defaults are pro, but every knob is yours:

```text
gap**30**            spacing between cards
pad**80**            space at the top
width**900**         page width
radius**8**          corner roundness
columns**3**         exact grid columns (still responsive)
align**left**        left, center, right
anim**zoom**         fade, slide, zoom, bounce, none
hover**glow**        lift, glow, zoom, none
shadow**big**        big, none
gradient**#111111, #333333**
bgimage**https://x.com/bg.jpg**
sticky**no**         nav stops following
```

Layout containers - anything inside sits side by side:

```text
row****
col****
heading**Left side**
text**Words here**
end****
col****
image**https://x.com/pic.jpg | pic**
end****
end****
```

`box**** ... end****` makes a boxed section, `grid**3** ... end****`
an exact 3-column grid. Name anything with `class**my-hero**` or
`id**top**`, then style it with the escape hatch:

```text
css**.my-hero .hero h1{letter-spacing:-3px}**
```

With templates for the 90% and these knobs for the last 10%, a master
can recreate almost any site 1:1 - see `examples/modal.meow`, a
full modal.com homepage recreated in 63 lines - green marquee banner, logo nav, accent hero, labelled dot-art, inference/sandboxes/training bands with terminals and chips, numbered infra rows, dashboard strip, pale quote + updates band, big CTA and footer columns, live at
https://meowscript-modal.vercel.app

Files end with `.meow`. Scroll animations, mobile menu, hover effects
and responsive layout are built in.

Made by MeowSamOPDZN Studio. MIT license.

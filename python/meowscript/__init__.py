"""MeowScript turns easy lines into a web page.

One line looks like this: heading**Hello World!**
"""

import html as _html
import re

__version__ = "0.1.0"

THEMES = {
    "light": ("#fff8f0", "#23202b", "#7c4dff", "#ffffff"),
    "dark": ("#17141f", "#f5f1ff", "#b388ff", "#241f33"),
    "pink": ("#fff0f6", "#3d1230", "#e64980", "#ffffff"),
    "blue": ("#eef6ff", "#102a43", "#1971c2", "#ffffff"),
    "green": ("#eefbf3", "#123524", "#2b8a3e", "#ffffff"),
    "sunset": ("#fff4e6", "#3d2200", "#e8590c", "#fffaf2"),
}


def _pretty(text):
    out = _html.escape(text)
    out = re.sub(r"\*([^*]+)\*", r"<em>\1</em>", out)
    return re.sub(r"`([^`]+)`", r"<code>\1</code>", out)


def _url(u):
    u = (u or "").strip()
    if re.match(r"(https?://|mailto:|#|/)", u, re.I):
        return _html.escape(u, quote=True)
    return "#"


def compile(source):
    """MeowScript code in, full HTML page out. Returns (html, warnings)."""
    warnings = []
    title = "My MeowScript Page"
    theme = THEMES["light"]
    bg = fg = ""
    center = False
    body = []

    for raw in str(source).splitlines():
        line = raw.strip()
        if not line or line.startswith("//"):
            continue
        m = re.match(r"^([a-zA-Z]+)\*\*([\s\S]*)\*\*$", line)
        if not m:
            warnings.append("skip: " + line)
            continue
        word, text = m.group(1).lower(), m.group(2).strip()
        parts = [p.strip() for p in text.split("|")]

        if word == "title":
            title = text
        elif word == "theme":
            theme = THEMES.get(text.lower(), theme)
        elif word == "bg":
            bg = text
        elif word == "color":
            fg = text
        elif word == "center":
            center = text.lower() != "no"
        elif word == "heading":
            body.append(f"<h1>{_pretty(text)}</h1>")
        elif word == "sub":
            body.append(f"<h2>{_pretty(text)}</h2>")
        elif word == "text":
            body.append(f"<p>{_pretty(text)}</p>")
        elif word == "bold":
            body.append(f"<p><strong>{_pretty(text)}</strong></p>")
        elif word == "small":
            body.append(f'<p class="small">{_pretty(text)}</p>')
        elif word == "quote":
            body.append(f"<blockquote>{_pretty(text)}</blockquote>")
        elif word == "code":
            body.append(f"<pre>{_html.escape(text)}</pre>")
        elif word == "emoji":
            body.append(f'<div class="big">{_html.escape(text)}</div>')
        elif word == "list":
            items = "".join(f"<li>{_pretty(i.strip())}</li>" for i in text.split(","))
            body.append(f"<ul>{items}</ul>")
        elif word == "numbered":
            items = "".join(f"<li>{_pretty(i.strip())}</li>" for i in text.split(","))
            body.append(f"<ol>{items}</ol>")
        elif word == "button":
            body.append(f'<a class="btn" href="{_url(parts[1] if len(parts) > 1 else "")}">{_pretty(parts[0])}</a>')
        elif word == "link":
            body.append(f'<p><a href="{_url(parts[1] if len(parts) > 1 else "")}">{_pretty(parts[0])}</a></p>')
        elif word == "image":
            alt = _html.escape(parts[1] if len(parts) > 1 else "", quote=True)
            body.append(f'<img src="{_url(parts[0])}" alt="{alt}">')
        elif word == "card":
            body.append(f'<div class="card"><h3>{_pretty(parts[0])}</h3><p>{_pretty(parts[1] if len(parts) > 1 else "")}</p></div>')
        elif word == "line":
            body.append("<hr>")
        elif word == "space":
            body.append(f'<div class="space {"big-space" if text == "big" else ""}"></div>')
        elif word == "video":
            yt = re.search(r"(?:youtube\.com/watch\?v=|youtu\.be/)([\w-]{6,})", text)
            if yt:
                body.append(f'<div class="video"><iframe src="https://www.youtube.com/embed/{yt.group(1)}" allowfullscreen></iframe></div>')
            else:
                body.append(f'<video controls src="{_url(text)}"></video>')
        else:
            warnings.append("unknown word: " + word)

    page_bg, page_fg, accent, card = bg or theme[0], fg or theme[1], theme[2], theme[3]
    align = "text-align:center;" if center else ""
    list_align = "display:inline-block; text-align:left;" if center else ""
    page = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{_html.escape(title)}</title>
<style>
  body {{ margin:0; font-family: system-ui, sans-serif; background:{_html.escape(page_bg)}; color:{_html.escape(page_fg)}; }}
  main {{ max-width:760px; margin:0 auto; padding:48px 22px 70px; {align} }}
  h1 {{ font-size:clamp(34px,7vw,58px); line-height:1.05; margin:.2em 0; }}
  h2 {{ font-size:28px; margin:1.2em 0 .4em; }}
  p {{ font-size:19px; line-height:1.6; }}
  .small {{ font-size:14px; opacity:.75; }}
  .big {{ font-size:72px; line-height:1.2; }}
  blockquote {{ border-left:5px solid {accent}; margin:24px 0; padding:4px 18px; font-size:22px; }}
  pre, code {{ background:{card}; border-radius:8px; }}
  pre {{ padding:16px; overflow:auto; }}
  code {{ padding:2px 7px; }}
  ul, ol {{ font-size:19px; line-height:1.9; {list_align} }}
  .btn {{ display:inline-block; background:{accent}; color:#fff; text-decoration:none;
         font-weight:700; font-size:18px; padding:14px 28px; border-radius:999px; margin:12px 6px; }}
  a {{ color:{accent}; }}
  img, video {{ max-width:100%; border-radius:18px; margin:16px 0; }}
  .video {{ position:relative; padding-top:56.25%; margin:16px 0; }}
  .video iframe {{ position:absolute; inset:0; width:100%; height:100%; border:0; border-radius:18px; }}
  .card {{ background:{card}; border-radius:20px; padding:22px 26px; margin:16px 0;
          box-shadow:0 8px 30px rgba(0,0,0,.08); text-align:left; }}
  .card h3 {{ margin:0 0 6px; font-size:24px; }}
  .card p {{ margin:0; }}
  hr {{ border:0; border-top:2px solid {accent}; opacity:.35; margin:34px 0; }}
  .space {{ height:26px; }} .big-space {{ height:70px; }}
</style>
</head>
<body>
<main>
{chr(10).join(body)}
</main>
</body>
</html>"""
    return page, warnings

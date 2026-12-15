# meow page.meow        makes page.html
# meow app page.meow    makes a full-stack folder with backend
# meow serve page.meow  runs page plus backend with a real database
import sys
from pathlib import Path

from . import _compile_full, build_app, compile


def main():
    args = sys.argv[1:]
    if not args:
        print("use: meow page.meow | meow app page.meow | meow serve page.meow")
        return 1
    mode = "page"
    if args[0] in ("app", "serve"):
        mode, args = args[0], args[1:]
    if not args:
        print("which .meow file?")
        return 1
    src = Path(args[0])
    source = src.read_text(encoding="utf-8")

    if mode == "serve":
        from .server import serve
        page, warnings, spec = _compile_full(source)
        for w in warnings:
            print("warning:", w)
        port = int(args[1]) if len(args) > 1 else 8000
        serve(page, spec, db_path=str(src.with_suffix(".db")), port=port)
        return 0

    if mode == "app":
        files, warnings = build_app(source)
        folder = Path(args[1]) if len(args) > 1 else src.with_suffix("")
        for name, content in files.items():
            target = folder / name
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_text(content, encoding="utf-8")
            print("made", target)
        for w in warnings:
            print("warning:", w)
        print("deploy that folder on Vercel, backend included")
        return 0

    page, warnings = compile(source)
    out = src.with_suffix(".html")
    out.write_text(page, encoding="utf-8")
    for w in warnings:
        print("warning:", w)
    print("made", out)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

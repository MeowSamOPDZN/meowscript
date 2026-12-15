# meow page.meow makes page.html
import sys
from pathlib import Path
from . import compile


def main():
    if len(sys.argv) < 2:
        print("use: meow page.meow")
        return 1
    src = Path(sys.argv[1])
    page, warnings = compile(src.read_text(encoding="utf-8"))
    out = src.with_suffix(".html")
    out.write_text(page, encoding="utf-8")
    for w in warnings:
        print("warning:", w)
    print("made", out)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())


import os, subprocess, sys
from fontTools.ttLib import TTFont

root = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
out = os.path.join(root, "assets", "fonts")
os.makedirs(out, exist_ok=True)

chars = set()
for hi in range(0xB0, 0xD8):
    for lo in range(0xA1, 0xFF):
        try:
            chars.add(bytes([hi, lo]).decode("gb2312"))
        except Exception:
            pass

chars |= set(chr(i) for i in range(0x20, 0x7F))
chars |= set("　、。〃〈〉《》「」『』【】〔〕〖〗〘〙〚〛〜〝〞〟〰〾〿–—‘’‛“”„‟…‧﹏·")
chars |= set("←↑→↓↔↕↖↗↘↙⇄⇅■□▲△▼▽◆◇○●◎★☆✓✔✕✖✗✘±×÷≈≠≤≥∞°′″µΩΔΣΠ√∑∫№™©®§¶†‡•‰")
chars |= set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz")
text = "".join(sorted(chars))
text_path = os.path.join(os.path.dirname(__file__), "cjk-charset.txt")
with open(text_path, "w", encoding="utf-8") as f:
    f.write(text)
print("chars", len(text))

jobs = [
    (r"C:\Windows\Fonts\NotoSerifSC-VF.ttf", os.path.join(out, "noto-serif-sc-sub.woff2")),
    (r"C:\Windows\Fonts\NotoSansSC-VF.ttf", os.path.join(out, "noto-sans-sc-sub.woff2")),
    (os.path.join(root, "..", "archive", "dndl-2.0", "experiments", "DNDL2-精修", "site", "assets", "fonts-src", "oswald.ttf"), os.path.join(out, "oswald.woff2")),
    (os.path.join(root, "..", "archive", "dndl-2.0", "experiments", "DNDL2-精修", "site", "assets", "fonts-src", "plexmono.ttf"), os.path.join(out, "plex-mono.woff2")),
]
for src, dst in jobs:
    if not os.path.exists(src):
        print("MISSING", src); continue
    cmd = [sys.executable, "-m", "fontTools.subset", src,
           "--text-file=" + text_path,
           "--flavor=woff2",
           "--layout-features=*",
           "--glyph-names",
           "--symbol-cmap",
           "--legacy-cmap",
           "--notdef-glyph",
           "--notdef-outline",
           "--recommended-glyphs",
           "--name-IDs=*",
           "--name-legacy",
           "--name-languages=*",
           "--output-file=" + dst]
    r = subprocess.run(cmd, capture_output=True, text=True)
    print(os.path.basename(dst), r.returncode, os.path.getsize(dst) if os.path.exists(dst) else "-", (r.stderr or "")[-300:])

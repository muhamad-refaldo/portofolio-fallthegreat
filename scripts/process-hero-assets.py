from collections import deque
from pathlib import Path
import sys

from PIL import Image, ImageFilter

PROJECT = Path(__file__).resolve().parents[1]
IMAGES = PROJECT / "public" / "images"

if len(sys.argv) != 4:
    raise SystemExit("usage: process-hero-assets.py MOUNTAIN_JPG TREES_JPG CHALK_JPG")

SRC_MOUNTAIN = Path(sys.argv[1])
SRC_TREES = Path(sys.argv[2])
SRC_CHALK = Path(sys.argv[3])
RAW_MOUNTAIN = IMAGES / "hero-mountain-raw.jpg"
RAW_TREES = IMAGES / "hero-trees-raw.jpg"
RAW_CHALK = IMAGES / "hero-mountain-chalk-raw.jpg"

IMAGES.mkdir(parents=True, exist_ok=True)
for raw, source in (
    (RAW_MOUNTAIN, SRC_MOUNTAIN),
    (RAW_TREES, SRC_TREES),
    (RAW_CHALK, SRC_CHALK),
):
    raw.write_bytes(source.read_bytes())

for raw, output in (
    (RAW_MOUNTAIN, IMAGES / "hero-salak-light.webp"),
    (RAW_CHALK, IMAGES / "hero-salak-dark.webp"),
):
    mountain = Image.open(raw).convert("RGB")
    w, h = mountain.size
    mountain = mountain.crop((100, 48, w - 72, h - 36))
    target_width = 2200
    target_height = round(mountain.height * target_width / mountain.width)
    mountain = mountain.resize((target_width, target_height), Image.Resampling.LANCZOS)
    mountain.save(output, "WEBP", quality=82, method=6, exif=b"", xmp="")

trees = Image.open(RAW_TREES).convert("RGB")
w, h = trees.size
px = trees.load()

# Flood near-white pixels connected to the outer border. The centre opening in
# this drawing is connected to the paper margin; internal leaf highlights are
# not, so they stay opaque instead of being globally colour-keyed away.
opening_mask = Image.new("L", (w, h), 0)
op = opening_mask.load()
queue = deque()
for x in range(w):
    queue.append((x, 0))
    queue.append((x, h - 1))
for y in range(h):
    queue.append((0, y))
    queue.append((w - 1, y))
visited = set()
while queue:
    x, y = queue.popleft()
    if (x, y) in visited:
        continue
    visited.add((x, y))
    if min(px[x, y]) <= 238:
        continue
    op[x, y] = 255
    for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
        if 0 <= nx < w and 0 <= ny < h and (nx, ny) not in visited:
            queue.append((nx, ny))

alpha = Image.new("L", (w, h), 255)
alpha.paste(Image.new("L", (w, h), 0), (0, 0), opening_mask)
alpha = alpha.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.6))
rgba = trees.convert("RGBA")
rgba.putalpha(alpha)

overlap = 24
out_left = IMAGES / "hero-trees-left.webp"
out_right = IMAGES / "hero-trees-right.webp"
rgba.crop((0, 0, w // 2 + overlap, h)).save(out_left, "WEBP", quality=88, method=6, exif=b"", xmp="")
rgba.crop((w // 2 - overlap, 0, w, h)).save(out_right, "WEBP", quality=88, method=6, exif=b"", xmp="")

outputs = [
    IMAGES / "hero-salak-light.webp",
    IMAGES / "hero-salak-dark.webp",
    out_left,
    out_right,
]
for path in outputs:
    check = Image.open(path)
    check.load()
    print(path.name, check.size, check.mode)

for path in (out_left, out_right):
    check = Image.open(path).convert("RGBA")
    a = check.getchannel("A")
    print(path.name, "inner alpha", a.getpixel((check.width // 2, h // 2)),
          "left edge", a.getpixel((2, h // 2)),
          "right edge", a.getpixel((check.width - 3, h // 2)))

for raw in (RAW_MOUNTAIN, RAW_TREES, RAW_CHALK):
    raw.unlink()
print("raw staged JPGs removed")

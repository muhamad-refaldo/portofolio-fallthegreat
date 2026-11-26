from collections import deque
from pathlib import Path

from PIL import Image, ImageFilter

PROJECT = Path(__file__).resolve().parents[1]
IMAGES = PROJECT / "public" / "images"
RAW = IMAGES / "hero-trees-mobile-raw.jpg"
OUT_LEFT = IMAGES / "hero-tree-mobile-left.webp"
OUT_RIGHT = IMAGES / "hero-tree-mobile-right.webp"

source = Image.open(RAW).convert("RGB")
w, h = source.size
px = source.load()

# Flood near-white pixels connected to the centre opening. The trees touch
# the outer edges, so the white opening is not connected to the frame.
opening = Image.new("L", (w, h), 0)
op = opening.load()
queue = deque([(w // 2, h // 2)])
visited = {(w // 2, h // 2)}
while queue:
    x, y = queue.popleft()
    if min(px[x, y]) <= 238:
        continue
    op[x, y] = 255
    for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
        if 0 <= nx < w and 0 <= ny < h and (nx, ny) not in visited:
            visited.add((nx, ny))
            queue.append((nx, ny))

alpha = Image.new("L", (w, h), 255)
alpha.paste(Image.new("L", (w, h), 0), (0, 0), opening)
# Shrink the opaque edge by 1px, then soften without a white fringe.
alpha = alpha.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.6))
rgba = source.convert("RGBA")
rgba.putalpha(alpha)

mid = w // 2
rgba.crop((0, 0, mid, h)).save(OUT_LEFT, "WEBP", quality=88, method=6, exif=b"", xmp="")
rgba.crop((mid, 0, w, h)).save(OUT_RIGHT, "WEBP", quality=88, method=6, exif=b"", xmp="")

for path in (OUT_LEFT, OUT_RIGHT):
    check = Image.open(path).convert("RGBA")
    check.load()
    a = check.getchannel("A")
    print(path.name, check.size, check.mode, "centre alpha", a.getpixel((check.width - 1, h // 2)))

RAW.unlink()
print("raw mobile tree JPG removed")

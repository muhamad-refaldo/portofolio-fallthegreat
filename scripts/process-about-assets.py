from collections import deque
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

PROJECT = Path(__file__).resolve().parents[1]
IMAGES = PROJECT / "public" / "images"
LOGOS = IMAGES / "logos"
RAW_PORTRAIT = IMAGES / "about-portrait-raw.jpg"
RAW_NARUTO = IMAGES / "about-naruto-raw.jpg"

# Shared transparent 3:4 canvas with 15%-20% headroom above Refaldo's hair crown.
CANVAS_W, CANVAS_H = 900, 1200
WEBP = {"quality": 88, "method": 6, "exif": b"", "xmp": ""}

# Fixed anatomical landmarks on the shared 900x1200 canvas.
PORTRAIT_EYE = (465.0, 370.0)
NARUTO_SOURCE_EYE = (401.5, 348.0)
NARUTO_SCALE = (1.42, 1.42)
NARUTO_OFFSET = (-4, 0)
NARUTO_ALIGNMENT = (
    ("eyes", PORTRAIT_EYE, 8.0, 8.0),
    ("chin", (463.0, 503.0), 12.0, 12.0),
    ("shoulders", (454.0, 700.0), 14.0, 20.0),
    ("torso", (450.0, 900.0), 14.0, 20.0),
    ("hands", (445.0, 1100.0), 16.0, 24.0),
)


def flood_background(rgb, near_background):
    w, h = rgb.size
    px = rgb.load()
    mask = Image.new("L", (w, h), 0)
    op = mask.load()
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
        r, g, b = px[x, y]
        if not near_background(r, g, b):
            continue
        op[x, y] = 255
        for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
            if 0 <= nx < w and 0 <= ny < h and (nx, ny) not in visited:
                queue.append((nx, ny))
    return mask


def alpha_from_background(source, near_background, erode=3, blur=0.5):
    rgb = source.convert("RGB")
    alpha = Image.new("L", rgb.size, 255)
    alpha.paste(Image.new("L", rgb.size, 0), (0, 0), flood_background(rgb, near_background))
    return alpha.filter(ImageFilter.MinFilter(erode)).filter(ImageFilter.GaussianBlur(blur))


def decontaminate_edges(rgb_image, alpha_image, hair_top_limit=320):
    """Bleed interior foreground color into partial-alpha edges to prevent white halos on dark Chalk."""
    rgb_arr = np.asarray(rgb_image.convert("RGB")).astype(np.float32)
    a_arr = np.asarray(alpha_image).astype(np.float32) / 255.0

    core = np.asarray(alpha_image.filter(ImageFilter.MinFilter(5))) > 240
    hair_core = np.asarray(alpha_image.filter(ImageFilter.MinFilter(11))) > 245

    decontam = rgb_arr.copy()
    known = core.copy()
    for _ in range(7):
        nxt = decontam.copy()
        nxt_known = known.copy()
        for dy, dx in ((-1, 0), (1, 0), (0, -1), (0, 1), (-1, -1), (-1, 1), (1, -1), (1, 1)):
            shifted_k = np.roll(np.roll(known, dy, axis=0), dx, axis=1)
            shifted_c = np.roll(np.roll(decontam, dy, axis=0), dx, axis=1)
            take = (~nxt_known) & shifted_k
            nxt[take] = shifted_c[take]
            nxt_known |= take
        decontam = nxt
        known = nxt_known

    out_rgb = rgb_arr.copy()
    out_a = a_arr.copy()
    rim = (out_a > 0) & (~core)
    out_rgb[rim] = decontam[rim]

    ys_grid = np.arange(rgb_image.height)[:, None]
    bright_hair_fringe = (
        (ys_grid < hair_top_limit)
        & (out_a > 0)
        & (~hair_core)
        & (rgb_arr.min(axis=2) > 125)
        & ((rgb_arr.max(axis=2) - rgb_arr.min(axis=2)) < 28)
    )
    out_rgb[bright_hair_fringe] = np.minimum(out_rgb[bright_hair_fringe], 58.0)
    out_a[bright_hair_fringe] *= 0.45

    bright_edge = (out_a < 0.35) & (out_rgb.min(axis=2) > 205)
    out_a[bright_edge] = 0.0

    result = Image.fromarray(np.clip(out_rgb, 0, 255).astype(np.uint8), "RGB").convert("RGBA")
    result.putalpha(Image.fromarray(np.clip(out_a * 255.0, 0, 255).astype(np.uint8), "L"))
    return result


def save(path, image):
    image.convert("RGBA").save(path, "WEBP", **WEBP)
    check = Image.open(path).convert("RGBA")
    a = check.getchannel("A")
    print(
        path.name,
        check.size,
        check.mode,
        "corners",
        [a.getpixel(p) for p in ((0, 0), (check.width - 1, 0), (0, check.height - 1), (check.width - 1, check.height - 1))],
    )


def is_portrait_ready(source):
    bbox = source.getchannel("A").getbbox()
    return (
        source.size == (CANVAS_W, CANVAS_H)
        and bbox is not None
        and round(CANVAS_H * 0.15) <= bbox[1] <= round(CANVAS_H * 0.21)
        and bbox[3] == CANVAS_H
    )


def build_portrait():
    if RAW_PORTRAIT.exists():
        raw = Image.open(RAW_PORTRAIT).convert("RGB")
        alpha_raw = alpha_from_background(
            raw,
            lambda r, g, b: min(r, g, b) >= 220 and (max(r, g, b) - min(r, g, b)) <= 22,
            erode=7,
            blur=1.0,
        )
        fit_w = round(raw.width * (CANVAS_H / raw.height))
        pad_x = (CANVAS_W - fit_w) // 2
        rgb_canvas = Image.new("RGB", (CANVAS_W, CANVAS_H), (0, 0, 0))
        rgb_canvas.paste(raw.resize((fit_w, CANVAS_H), Image.Resampling.LANCZOS), (pad_x, 0))
        a_canvas = Image.new("L", (CANVAS_W, CANVAS_H), 0)
        a_canvas.paste(alpha_raw.resize((fit_w, CANVAS_H), Image.Resampling.LANCZOS), (pad_x, 0))
        return decontaminate_edges(rgb_canvas, a_canvas), True

    source = Image.open(IMAGES / "about-portrait.webp").convert("RGBA")
    if is_portrait_ready(source):
        return source, False
    raise FileNotFoundError(f"Missing {RAW_PORTRAIT} to rebuild non-3:4 portrait")


def clean_naruto_pockets(source):
    """Clear the enclosed white triangle under Naruto's left headband ribbon."""
    arr = np.asarray(source).copy()
    px = arr[434:464, 334:358]
    white = (px[:, :, 3] > 32) & (px[:, :, :3].min(axis=2) > 225)
    px[white, 3] = 0
    return Image.fromarray(arr, "RGBA")


def is_naruto_ready(source):
    bbox = source.getchannel("A").getbbox()
    return source.size == (CANVAS_W, CANVAS_H) and bbox is not None and bbox[3] == CANVAS_H


def build_naruto():
    """Scale and align Naruto 1:1 onto the shared 900x1200 canvas."""
    if RAW_NARUTO.exists():
        raw = Image.open(RAW_NARUTO).convert("RGB")
        alpha_raw = alpha_from_background(
            raw,
            lambda r, g, b: min(r, g, b) >= 226 and (max(r, g, b) - min(r, g, b)) <= 22,
            erode=3,
            blur=0.5,
        )
        source = decontaminate_edges(raw, alpha_raw, hair_top_limit=0)
    else:
        source = Image.open(IMAGES / "about-naruto.webp").convert("RGBA")
        if is_naruto_ready(source):
            return source, False

    cleaned = clean_naruto_pockets(source)
    scaled = cleaned.resize(
        (round(source.width * NARUTO_SCALE[0]), round(source.height * NARUTO_SCALE[1])),
        Image.Resampling.LANCZOS,
    )
    x = round(PORTRAIT_EYE[0] - NARUTO_SOURCE_EYE[0] * NARUTO_SCALE[0]) + NARUTO_OFFSET[0]
    y = round(PORTRAIT_EYE[1] - NARUTO_SOURCE_EYE[1] * NARUTO_SCALE[1]) + NARUTO_OFFSET[1]
    result = Image.new("RGBA", (CANVAS_W, CANVAS_H), (0, 0, 0, 0))
    result.alpha_composite(scaled, (x, y))
    return result, True


def eye_alpha(layer, eye):
    x, y = (round(value) for value in eye)
    return max(
        layer.getchannel("A").getpixel((x + dx, y + dy))
        for dx in range(-2, 3)
        for dy in range(-2, 3)
    )


def row_span(layer, y):
    alpha = layer.getchannel("A")
    xs = [x for x in range(layer.width) if alpha.getpixel((x, y)) > 128]
    if not xs:
        return None
    return min(xs), max(xs), max(xs) - min(xs), (min(xs) + max(xs)) / 2


def eye_midpoint(layer):
    arr = np.asarray(layer)
    centers = []
    for x0, x1 in ((385, 445), (480, 540)):
        patch = arr[350:395, x0:x1, :3].mean(axis=2)
        cutoff = patch.min() + 35.0
        ys, xs = np.where(patch <= cutoff)
        centers.append((float(xs.mean() + x0), float(ys.mean() + 350)))
    return ((centers[0][0] + centers[1][0]) / 2.0, (centers[0][1] + centers[1][1]) / 2.0)


def verify_alignment(portrait, naruto):
    """Create the 50% stack, inspect landmarks, then delete the debug file."""
    debug = IMAGES / "about-alignment-debug.png"
    canvas = Image.new("RGBA", portrait.size, (250, 246, 238, 255))
    canvas.alpha_composite(portrait)
    overlay = naruto.copy()
    overlay.putalpha(overlay.getchannel("A").point(lambda value: value // 2))
    canvas.alpha_composite(overlay)
    canvas.convert("RGB").save(debug)

    try:
        assert portrait.size == naruto.size == (CANVAS_W, CANVAS_H), "canvas size mismatch"
        assert eye_alpha(portrait, PORTRAIT_EYE) > 128, "portrait eye gone"
        assert eye_alpha(naruto, PORTRAIT_EYE) > 128, "Naruto eye misaligned"

        p_mid = eye_midpoint(portrait)
        n_mid = eye_midpoint(naruto)
        assert abs(p_mid[0] - n_mid[0]) <= NARUTO_ALIGNMENT[0][2], f"eye center x drift: {p_mid} vs {n_mid}"
        assert abs(p_mid[1] - n_mid[1]) <= NARUTO_ALIGNMENT[0][3], f"eye center y drift: {p_mid} vs {n_mid}"

        for name, point, x_tol, y_tol in NARUTO_ALIGNMENT:
            if name == "eyes":
                assert abs(p_mid[0] - point[0]) <= x_tol, f"portrait eye center drift: {p_mid}"
                assert abs(n_mid[0] - point[0]) <= x_tol, f"Naruto eye center drift: {n_mid}"
                continue
            p_span = row_span(portrait, round(point[1]))
            n_span = row_span(naruto, round(point[1]))
            assert p_span and n_span, f"missing row span at {name}"
            assert abs(p_span[3] - point[0]) <= x_tol, f"portrait center drift at {name}: {p_span[3]}"
            assert abs(p_span[3] - n_span[3]) <= x_tol, f"Naruto center drift at {name}: {p_span[3]} vs {n_span[3]}"
            if name in ("shoulders", "torso", "hands"):
                assert abs(p_span[2] - n_span[2]) <= y_tol, f"{name} width drift: {p_span[2]} vs {n_span[2]}"

        p_bbox = portrait.getchannel("A").getbbox()
        n_bbox = naruto.getchannel("A").getbbox()
        assert p_bbox and CANVAS_H * 0.15 <= p_bbox[1] <= CANVAS_H * 0.21, f"portrait headroom out of 15-21%: {p_bbox}"
        assert n_bbox and CANVAS_H * 0.10 <= n_bbox[1] < p_bbox[1], f"Naruto headroom invalid: {n_bbox}"
        assert p_bbox[3] == n_bbox[3] == CANVAS_H, "waist bottom edge mismatch"
        assert abs(p_bbox[0] - n_bbox[0]) <= 12 and abs(p_bbox[2] - n_bbox[2]) <= 16, "shoulder silhouette drift"
    finally:
        debug.unlink(missing_ok=True)


def clean_logo(source):
    rgb = source.convert("RGB")
    alpha = source.getchannel("A")
    px = rgb.load()
    ap = alpha.load()
    w, h = source.size
    for y in range(h):
        for x in range(w):
            r, g, b = px[x, y]
            lo = min(r, g, b)
            if lo >= 200 and ap[x, y] > 0:
                strength = max(0, min(255, round((lo - 200) * 255 / 45)))
                ap[x, y] = min(ap[x, y], 255 - strength)
    return alpha.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.5))


def trim_alpha(image, alpha, pad=4):
    rgba = image.convert("RGBA")
    rgba.putalpha(alpha)
    bbox = rgba.getchannel("A").getbbox()
    if not bbox:
        return rgba
    left, top, right, bottom = bbox
    return rgba.crop((
        max(0, left - pad),
        max(0, top - pad),
        min(rgba.width, right + pad),
        min(rgba.height, bottom + pad),
    ))


def process_logos():
    for source_path in sorted(LOGOS.glob("*.webp")):
        source = Image.open(source_path).convert("RGBA")
        alpha = source.getchannel("A")
        corners = [
            alpha.getpixel(point)
            for point in ((0, 0), (source.width - 1, 0), (0, source.height - 1), (source.width - 1, source.height - 1))
        ]
        if max(corners) < 64:
            continue
        save(source_path, trim_alpha(source, clean_logo(source)))


if __name__ == "__main__":
    portrait, portrait_changed = build_portrait()
    naruto, naruto_changed = build_naruto()
    verify_alignment(portrait, naruto)
    if portrait_changed:
        save(IMAGES / "about-portrait.webp", portrait)
    if naruto_changed:
        save(IMAGES / "about-naruto.webp", naruto)
    process_logos()
    RAW_PORTRAIT.unlink(missing_ok=True)
    RAW_NARUTO.unlink(missing_ok=True)
    print("about assets processed locally")

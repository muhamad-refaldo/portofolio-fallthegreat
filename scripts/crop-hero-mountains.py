"""Crop the two supplied hero paintings to the same inner illustration frame."""

from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SOURCES = (
    (ROOT / "images/hero-mountain-raw.jpg", ROOT / "public/images/hero-salak-light.webp"),
    (ROOT / "images/hero-mountain-chalk-raw.jpg", ROOT / "public/images/hero-salak-dark.webp"),
)
CROP_BOX = (148, 98, 2612, 1432)
TARGET_WIDTH = 2200


def crop_hero(source: Path, destination: Path) -> None:
    with Image.open(source) as original:
        if original.size != (2752, 1536):
            raise ValueError(f"unexpected source size: {source.name} {original.size}")
        image = original.crop(CROP_BOX)
        height = round(image.height * TARGET_WIDTH / image.width)
        image = image.resize((TARGET_WIDTH, height), Image.Resampling.LANCZOS)
        image.save(destination, "WEBP", quality=82, method=6, exif=b"", xmp="")
        print(f"{destination.name}: {image.width}x{image.height}")


def main() -> None:
    for source, destination in SOURCES:
        crop_hero(source, destination)
    staged = ROOT / "public/images"
    for name in ("hero-mountain-raw.jpg", "hero-mountain-chalk-raw.jpg", "hero-trees-raw.jpg"):
        (staged / name).unlink(missing_ok=True)


if __name__ == "__main__":
    main()

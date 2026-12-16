"""Build visible service photos. Never modify the original listing shots."""
from pathlib import Path
from PIL import Image, ImageEnhance, ImageOps

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "assets"
LAPTOP = Path(
    "/home/shtorm/.hermes/profiles/lander/cache/images/upload_b4ax293q.jpg"
)


def save_pair(image, stem, size=(1600, 1200), quality=84):
    image = ImageOps.exif_transpose(image).convert("RGB")
    image.thumbnail(size, Image.Resampling.LANCZOS)
    image.save(ASSETS / f"{stem}.jpg", quality=88, optimize=True)
    image.save(ASSETS / f"{stem}.webp", "WEBP", quality=quality, method=6)
    print(f"{stem}: {image.width}x{image.height}")


with Image.open(LAPTOP) as original:
    save_pair(original, "diagnostika-xentry")

with Image.open(ASSETS / "flash-headunit.jpg") as original:
    image = ImageEnhance.Contrast(ImageEnhance.Brightness(original).enhance(1.18)).enhance(1.1)
    save_pair(image, "flash-headunit-bright", size=(1200, 900))

with Image.open(ASSETS / "odo-cluster-truck.jpg") as original:
    image = ImageEnhance.Color(
        ImageEnhance.Contrast(ImageEnhance.Brightness(original).enhance(1.45)).enhance(1.22)
    ).enhance(1.12)
    save_pair(image, "odo-cluster-truck-bright", size=(1200, 900))

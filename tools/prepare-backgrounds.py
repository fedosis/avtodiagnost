"""Create muted photographic backgrounds; never modify the source images."""
from pathlib import Path
import sys
from PIL import Image, ImageEnhance, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parents[1]
SOURCES = {
    "diagnostika": Path(sys.argv[1]),
    "funktsii": ROOT / "assets/code-xentry.jpg",
    "proshivka": ROOT / "assets/flash-headunit.jpg",
    "probeg": ROOT / "assets/odo-cluster-truck.jpg",
}
output = ROOT / "assets/backgrounds"
output.mkdir(exist_ok=True)
for name, source in SOURCES.items():
    with Image.open(source) as original:
        image = ImageOps.exif_transpose(original).convert("RGB")
    image.thumbnail((1600, 1400), Image.Resampling.LANCZOS)
    neutral = ImageEnhance.Color(image).enhance(0.18)
    warm = ImageOps.colorize(ImageOps.grayscale(neutral), "#171b20", "#c2b5a2")
    image = Image.blend(neutral, warm, 0.72)
    is_workshop = name == "diagnostika"
    image = ImageEnhance.Contrast(image).enhance(0.65 if is_workshop else 0.5)
    image = ImageEnhance.Brightness(image).enhance(0.78 if is_workshop else 0.65)
    blur = {"diagnostika": 1.2, "funktsii": 10.0, "proshivka": 8.0, "probeg": 4.0}
    image = image.filter(ImageFilter.GaussianBlur(blur[name]))
    target = output / f"{name}-bg.webp"
    image.save(target, "WEBP", quality=78, method=6)
    print(f"{target.name}: {image.width}x{image.height}, {target.stat().st_size} bytes")

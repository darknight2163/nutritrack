"""
Prepares every photo in /image-sources for the website:
  - fixes orientation, converts to RGB, optional tight crop
  - resizes into responsive WebP variants (never upscales)
  - strips metadata
  - writes public/images/* and src/images.manifest.json

Run from the project root:   python3 scripts/optimize_images.py
Needs: pip install pillow   (with AVIF support, Pillow 11.3+ or pillow-avif-plugin)
"""
import json
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "image-sources"
OUT = ROOT / "public" / "images"
MANIFEST = ROOT / "src" / "images.manifest.json"

WIDTHS = (480, 800, 1280)   # responsive steps
QUALITY = 80

# key -> (source file, optional crop box as fractions (left, top, right, bottom))
PHOTOS = {
    "hero":      ("hero_healthy-poha.jpg", None),
    "bmi":       ("bmi_health-runners.jpg", None),
    "calories":  ("calories_plate.jpg", None),
    "foods":     ("foods_raw-food-india.webp", None),
    "plank":     ("plank.avif", None),
    "weight":    ("weight.avif", None),
    "running":   ("running.avif", None),
    "bowl":      ("bowl.avif", (0.14, 0.05, 0.86, 0.95)),   # bowl is small in frame, zoom in
    "weightLost": ("weight-lost.avif", None),
    "cycling":   ("cycling.avif", None),
    "water":     ("water.avif", None),
    "together":  ("together.avif", None),
}


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    manifest = {}
    for key, (filename, crop) in PHOTOS.items():
        im = ImageOps.exif_transpose(Image.open(SRC / filename)).convert("RGB")
        if crop:
            w, h = im.size
            l, t, r, b = crop
            im = im.crop((round(l * w), round(t * h), round(r * w), round(b * h)))
        w, h = im.size
        steps = sorted({s for s in WIDTHS if s < w} | {min(w, WIDTHS[-1])})
        variants = []
        for sw in steps:
            sh = round(h * sw / w)
            img = im if sw == w else im.resize((sw, sh), Image.LANCZOS)
            name = f"{key}-{sw}.webp"
            img.save(OUT / name, "WEBP", quality=QUALITY, method=6)
            variants.append({"w": sw, "file": name, "kb": round((OUT / name).stat().st_size / 1024)})
        manifest[key] = {"width": steps[-1], "height": round(h * steps[-1] / w), "variants": variants}
        print(f"{key:11s} {w}x{h} -> " + ", ".join(f"{v['w']}w {v['kb']}KB" for v in variants))
    MANIFEST.write_text(json.dumps(manifest, indent=2))
    print("manifest written:", MANIFEST.relative_to(ROOT))


if __name__ == "__main__":
    main()

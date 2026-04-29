"""
Extracts the base64-encoded PNG from a Sketch-style SVG export and emits
properly-sized favicon and logo assets into public/.

Run from the repo root:  python scripts/process-logo.py <source.svg>
"""
import base64
import re
import sys
from pathlib import Path
from io import BytesIO

from PIL import Image

REPO_ROOT = Path(__file__).resolve().parent.parent
PUBLIC = REPO_ROOT / "public"
PUBLIC.mkdir(exist_ok=True)


def extract_png_from_svg(svg_path: Path) -> Image.Image:
    text = svg_path.read_text(encoding="utf-8", errors="ignore")
    # The SVG wraps a single <image href="data:image/png;base64,...">
    match = re.search(r'href="data:image/png;base64,([^"]+)"', text)
    if not match:
        raise SystemExit("Could not find embedded base64 PNG inside SVG")
    raw = base64.b64decode(match.group(1))
    return Image.open(BytesIO(raw)).convert("RGBA")


def trim_alpha(img: Image.Image) -> Image.Image:
    """Crop transparent padding so the favicon uses every pixel."""
    bbox = img.getbbox()
    return img.crop(bbox) if bbox else img


def fit_square(img: Image.Image, size: int) -> Image.Image:
    """Resize the longest edge to `size`, keep aspect, centre on transparent canvas."""
    img.thumbnail((size, size), Image.LANCZOS)
    canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    canvas.paste(img, ((size - img.width) // 2, (size - img.height) // 2), img)
    return canvas


def main() -> None:
    if len(sys.argv) < 2:
        raise SystemExit("Usage: process-logo.py <source.svg>")
    src = Path(sys.argv[1])
    if not src.is_file():
        raise SystemExit(f"Source not found: {src}")

    raster = trim_alpha(extract_png_from_svg(src))
    print(f"Source PNG: {raster.size}")

    # Multi-resolution favicon (.ico)
    ico_sizes = [(16, 16), (32, 32), (48, 48), (64, 64)]
    ico_imgs = [fit_square(raster.copy(), s[0]) for s in ico_sizes]
    ico_path = PUBLIC / "favicon.ico"
    ico_imgs[0].save(ico_path, format="ICO", sizes=ico_sizes)

    # Modern PNG favicons + Apple touch icon + PWA sizes
    targets = {
        "favicon-16x16.png": 16,
        "favicon-32x32.png": 32,
        "apple-touch-icon.png": 180,
        "logo-192.png": 192,
        "logo-512.png": 512,
        "logo.png": 256,  # used by the in-app GlobalNav
    }
    for name, size in targets.items():
        out = fit_square(raster.copy(), size)
        out.save(PUBLIC / name, format="PNG", optimize=True)
        print(f"  -> public/{name} ({size}×{size}, {(PUBLIC / name).stat().st_size // 1024} KB)")

    print(f"  -> public/favicon.ico ({ico_path.stat().st_size // 1024} KB)")
    print("Done.")


if __name__ == "__main__":
    main()

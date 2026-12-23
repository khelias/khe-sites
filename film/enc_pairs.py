"""The renders of the decisions' stages (film/out/pair/) to the page's pictures: python film/enc_pairs.py"""

from pathlib import Path

from PIL import Image

HERE = Path(__file__).resolve().parent
OUT = HERE.parent / "src/landing/architecture/decisions/pairs"
OUT.mkdir(parents=True, exist_ok=True)
for path in sorted((HERE / "out/pair").glob("*-[ab].png")):
    to = OUT / f"{path.stem}.webp"
    Image.open(path).convert("RGBA").save(to, quality=84, method=6)
    print(to.name, to.stat().st_size // 1000, "kB")

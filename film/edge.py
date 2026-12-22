"""Names every frame whose picture touches the edge, where a box would be cut: edge.py 'film/out/wide/*.png'"""

import glob
import sys

import numpy as np
from PIL import Image

for s in sys.argv[1:]:
    for p in sorted(glob.glob(s)):
        a = np.asarray(Image.open(p).convert("RGBA"))[..., 3]
        e = [(a[0] > 9).sum(), (a[-1] > 9).sum(), (a[:, 0] > 9).sum(), (a[:, -1] > 9).sum()]
        if sum(e):
            print(p, "cut at top/bottom/left/right", [int(v) for v in e])

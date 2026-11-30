"""Zeichnet die App-Icons. Aufruf: python -I tools/make_icons.py icons"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw

S = 1024
im = Image.new('RGB', (S, S), '#14304f')
d = ImageDraw.Draw(im)
d.polygon([(330, 0), (470, 0), (960, 1024), (500, 1024)], fill='#2a5685')
d.polygon([(700, 0), (560, 0), (60, 1024), (520, 1024)], fill='#23496f')
d.rounded_rectangle([190, 640, 834, 860], 60, fill='#0a1522')
d.ellipse([250, 270, 774, 794], fill='#5c0210')
d.ellipse([250, 220, 774, 744], fill='#e5173f')
d.ellipse([330, 280, 560, 440], fill='#ff8b9b')
for n in (180, 192, 512):
    im.resize((n, n), Image.LANCZOS).save(Path(sys.argv[1]) / f'icon-{n}.png')

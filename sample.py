"""Cache the photo's brightness for offline browsers with restricted canvas access.
Run from the repository root with Pillow installed after replacing images/suryakanth-hero.webp.
"""
from pathlib import Path
from PIL import Image
import json
dist = Path(__file__).parent / 'dist'
image = Image.open(dist/'images/suryakanth-hero.webp').convert('RGBA')
palette = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'
rows = []
for y in range(112):
    line = ''
    for x in range(112):
        brightness, _, _, alpha = image.getpixel((int((x+0.5)*image.width/112), int((y+0.5)*image.height/112)))
        line += palette[round(brightness*35/255)] if alpha > 70 else '.'
    rows.append(line)
(dist/'shades.js').write_text('// Offline luminance map\nconst shades = '+json.dumps(rows,indent=1)+';\n')

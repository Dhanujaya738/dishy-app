"""Draws the Dishy app icon (gold bowl and steam on near black) in every size
Android and iOS need, plus the in-app logo. Run: python scripts/make_icon.py
Needs Pillow (pip install pillow)."""
import math, os, sys
from PIL import Image, ImageDraw

ROOT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), "..")
BACKGROUND = (12, 10, 18, 255)  # deep plum-black background
BOWL_MASK = (255, 255, 255, 255)  # bowl mask colour, replaced by the gradient
STEAM = (255, 236, 244, 255)  # soft pink-white steam
SS = 4  # supersampling

def draw_glyph(d, x0, y0, s):
    """Bowl with three wisps of steam inside a square box (x0, y0, size s)."""
    P = lambda u, v: (x0 + u * s, y0 + v * s)
    # bowl body: lower half of an ellipse
    d.chord([P(0.06, 0.20), P(0.94, 0.92)], 0, 180, fill=BOWL_MASK)
    # rim
    d.rounded_rectangle([P(0.0, 0.50), P(1.0, 0.60)], radius=0.05 * s, fill=BOWL_MASK)
    # foot
    d.rounded_rectangle([P(0.34, 0.90), P(0.66, 0.97)], radius=0.035 * s, fill=BOWL_MASK)
    # steam: three wavy lines
    w = 0.055 * s
    for cx, top in ((0.30, 0.10), (0.50, 0.02), (0.70, 0.10)):
        pts = []
        for i in range(401):
            t = i / 400
            v = top + t * (0.42 - top)
            u = cx + 0.045 * math.sin(t * 2 * math.pi)
            pts.append(P(u, v))
        for p in pts:
            d.ellipse([p[0] - w / 2, p[1] - w / 2, p[0] + w / 2, p[1] + w / 2], fill=STEAM)

def render(size, shape):
    big = size * SS
    im = Image.new('RGBA', (big, big), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if shape == 'square':      # iOS: full bleed, the system rounds the corners
        d.rectangle([0, 0, big, big], fill=BACKGROUND); g = 0.56
    elif shape == 'rounded':   # Android legacy square icon
        d.rounded_rectangle([0, 0, big - 1, big - 1], radius=big * 0.22, fill=BACKGROUND); g = 0.56
    elif shape == 'round':
        d.ellipse([0, 0, big - 1, big - 1], fill=BACKGROUND); g = 0.52
    elif shape == 'foreground':  # adaptive icon layer: 108dp canvas, keep inside 66dp
        g = 0.42
    gs = big * g
    # Draw the glyph on its own layer, then fill the bowl with a gold -> amber gradient.
    layer = Image.new('RGBA', (big, big), (0, 0, 0, 0))
    draw_glyph(ImageDraw.Draw(layer), (big - gs) / 2, (big - gs) / 2 - big * 0.01, gs)
    r, gch, b, a = layer.split()
    bowl_mask = Image.eval(b, lambda v: 255 if v > 240 else 0)
    bowl_mask = Image.composite(a, Image.new('L', (big, big), 0), bowl_mask)
    x0, y0, x1, y1 = bowl_mask.getbbox()
    # Sunset gradient across the bowl, top-left to bottom-right:
    # ember -> raspberry -> violet (the app's gradient tokens).
    stops = [(214, 59, 31), (224, 36, 94), (139, 44, 245)]
    small = 256
    grad = Image.new('RGBA', (small, small))
    px = grad.load()
    for yy in range(small):
        for xx in range(small):
            t = (xx + yy) / (2 * (small - 1))
            a, b, u = (stops[0], stops[1], t * 2) if t < 0.5 else (stops[1], stops[2], t * 2 - 1)
            px[xx, yy] = tuple(int(c0 + (c1 - c0) * u) for c0, c1 in zip(a, b)) + (255,)
    grad = grad.resize((max(x1 - x0, 1), max(y1 - y0, 1)), Image.BILINEAR)
    full = Image.new('RGBA', (big, big))
    full.paste(grad, (x0, y0))
    grad = full
    im.alpha_composite(layer)
    im.paste(grad, (0, 0), bowl_mask)
    return im.resize((size, size), Image.LANCZOS)

res = os.path.join(ROOT, 'android/app/src/main/res')
for dpi, scale in (('mdpi', 1), ('hdpi', 1.5), ('xhdpi', 2), ('xxhdpi', 3), ('xxxhdpi', 4)):
    folder = os.path.join(res, f'mipmap-{dpi}')
    render(int(48 * scale), 'rounded').save(os.path.join(folder, 'ic_launcher.png'))
    render(int(48 * scale), 'round').save(os.path.join(folder, 'ic_launcher_round.png'))
    render(int(108 * scale), 'foreground').save(os.path.join(folder, 'ic_launcher_foreground.png'))

ios = os.path.join(ROOT, 'ios/Dishy/Images.xcassets/AppIcon.appiconset')
render(1024, 'square').convert('RGB').save(os.path.join(ios, 'AppIcon-1024.png'))
render(512, 'rounded').save(os.path.join(ROOT, 'docs/icon.png'))

# In-app logo (sign-in header): 44 dp at 1x, 2x and 3x.
logo = os.path.join(ROOT, 'src/assets/images')
render(44, 'rounded').save(os.path.join(logo, 'logo.png'))
render(88, 'rounded').save(os.path.join(logo, 'logo@2x.png'))
render(132, 'rounded').save(os.path.join(logo, 'logo@3x.png'))

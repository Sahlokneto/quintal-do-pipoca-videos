# Textos grandes do "Pipoca Mandou" (título, comandos, "todo mundo junto") desenhados direto nos quadros renderizados.
# uso (dentro de engine/work): python3 ../tools/pmtext.py pastaQuadros textos.json pastaSaida
# textos.json = [[t0, t1, ["LINHA 1", "LINHA 2"], "#cor", tamanho_px], ...]  (a 1ª linha de um título pode ser menor: use tamanho como lista)
import sys, os, json, math
from PIL import Image, ImageDraw, ImageFont
src, spec, out = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(out, exist_ok=True)
FPS = 24
F = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'cta', 'Poppins-Bold.ttf')
items = json.load(open(spec))
_fc = {}
def font(px):
    if px not in _fc: _fc[px] = ImageFont.truetype(F, px)
    return _fc[px]
def hexc(h): h = h.lstrip('#'); return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))
def block(lines, color, sizes):
    ims = []
    for k, ln in enumerate(lines):
        px = sizes[k] if isinstance(sizes, list) else sizes
        f = font(px); bb = f.getbbox(ln, stroke_width=int(px * 0.09))
        w, h = bb[2] - bb[0] + 20, bb[3] - bb[1] + 20
        im = Image.new('RGBA', (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
        sw = int(px * 0.09)
        d.text((10 - bb[0] + 5, 10 - bb[1] + 7), ln, font=f, fill=(40, 30, 60, 160), stroke_width=sw, stroke_fill=(40, 30, 60, 160))
        d.text((10 - bb[0], 10 - bb[1]), ln, font=f, fill=hexc(color[k] if isinstance(color, list) else color), stroke_width=sw, stroke_fill=(43, 35, 70))
        ims.append(im)
    W = max(i.width for i in ims); H = sum(i.height for i in ims) - 14 * (len(ims) - 1)
    b = Image.new('RGBA', (W, H), (0, 0, 0, 0)); y = 0
    for i in ims: b.alpha_composite(i, ((W - i.width) // 2, y)); y += i.height - 14
    return b
blocks = [block(it[2], it[3], it[4]) for it in items]
def back(u):
    u = max(0, min(1, u)); c1 = 1.70158; c3 = c1 + 1
    return 1 + c3 * (u - 1) ** 3 + c1 * (u - 1) ** 2
names = sorted(f for f in os.listdir(src) if f.endswith('.jpg'))
for nm in names:
    i = int(nm[1:6]); t = i / FPS
    im = Image.open(os.path.join(src, nm)).convert('RGBA')
    for it, b in zip(items, blocks):
        t0, t1 = it[0], it[1]
        if t0 <= t < t1:
            s = min(back((t - t0) / 0.28), 1 - max(0, (t - (t1 - 0.18)) / 0.18))
            s = max(s, 0.01)
            maxw = im.width * 0.94
            k = min(1.0, maxw / b.width) * s
            bb = b.resize((max(1, int(b.width * k)), max(1, int(b.height * k))), Image.LANCZOS)
            yc = int(im.height * 0.105 + b.height * min(1.0, maxw / b.width) / 2)
            wob = math.sin(t * 6) * 2.5 if s > 0.98 else 0
            bb = bb.rotate(wob, resample=Image.BICUBIC, expand=True)
            im.alpha_composite(bb, (im.width // 2 - bb.width // 2, yc - bb.height // 2))
    im.convert('RGB').save(os.path.join(out, nm), quality=92)
print('ok', len(names))

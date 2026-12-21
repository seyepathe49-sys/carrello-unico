"""Genera le icone dell'app dal logo di Pathe (logo/logo-original.jpg oppure logo/logo-original.jpg.b64)."""
import base64, os
from PIL import Image

src_path = "logo/logo-original.jpg"
if not os.path.exists(src_path):
    with open("logo/logo-original.jpg.b64") as f:
        open(src_path, "wb").write(base64.b64decode(f.read()))
src = Image.open(src_path).convert("RGB")
bw = src.convert("L").point(lambda v: 255 if v > 60 else 0)
cart = src.crop(bw.getbbox())

def icon(size, content_frac, fn):
    cw, ch = cart.size
    s = content_frac * size / max(cw, ch)
    nw, nh = round(cw * s), round(ch * s)
    im = Image.new("RGB", (size, size), (0, 0, 0))
    im.paste(cart.resize((nw, nh), Image.LANCZOS), ((size - nw) // 2, (size - nh) // 2))
    im.save(fn, optimize=True)

os.makedirs("public/icons", exist_ok=True)
icon(192, 0.72, "public/icons/icon-192.png")
icon(512, 0.72, "public/icons/icon-512.png")
icon(512, 0.56, "public/icons/icon-maskable-512.png")  # dentro la zona sicura dei maskable
icon(180, 0.72, "public/icons/apple-touch-icon.png")
icon(32, 0.80, "public/icons/favicon-32.png")
icon(192, 0.85, "public/icons/logo.png")  # logo per l'intestazione

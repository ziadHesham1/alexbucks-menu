from pathlib import Path
import qrcode
import arabic_reshaper
from bidi.algorithm import get_display
from reportlab.pdfgen import canvas
from reportlab.lib.units import mm
from reportlab.lib.colors import HexColor, black, white
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont, shapeStr

ROOT = Path(__file__).resolve().parents[2]
URL = 'https://ziadhesham1.github.io/alexbucks-menu/'
DEST = ROOT / 'output/pdf/alexbucks-menu-qr.pdf'
pdfmetrics.registerFont(TTFont('Cairo', str(ROOT / 'assets/fonts/cairo-700.ttf'), shapable=True))
w, h = 105 * mm, 148 * mm
c = canvas.Canvas(str(DEST), pagesize=(w, h))
c.setTitle('AlexBucks Menu QR')
c.setAuthor('AlexBucks')
c.setFillColor(HexColor('#faf8f6'))
c.rect(0, 0, w, h, fill=1, stroke=0)
c.setStrokeColor(HexColor('#ad2035'))
c.setLineWidth(0.8 * mm)
c.roundRect(6 * mm, 6 * mm, w - 12 * mm, h - 12 * mm, 5 * mm, fill=0, stroke=1)
c.drawImage(str(ROOT / 'logo.png'), 7.5 * mm, 98 * mm,
            width=90 * mm, height=90 * 941 / 1672 * mm, mask='auto')

# Draw vector modules, including a four-module white quiet zone.
qr = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_Q, border=4)
qr.add_data(URL)
qr.make(fit=True)
matrix = qr.get_matrix()
size = 72 * mm
x, y = (w - size) / 2, 34 * mm
c.setFillColor(white)
c.roundRect(x - 2 * mm, y - 2 * mm, size + 4 * mm, size + 4 * mm, 3 * mm, fill=1, stroke=0)
module = size / len(matrix)
c.setFillColor(black)
for row_index, row in enumerate(matrix):
    for column_index, dark in enumerate(row):
        if dark:
            c.rect(x + column_index * module, y + (len(matrix) - 1 - row_index) * module,
                   module, module, fill=1, stroke=0)
c.linkURL(URL, (x, y, x + size, y + size), relative=0)
c.setFillColor(HexColor('#ad2035'))
c.setFont('Cairo', 15)
c.drawCentredString(w / 2, 22 * mm, shapeStr('امسح الكود وشوف المنيو', 'Cairo', 15, force=True))
c.save()
print(DEST)

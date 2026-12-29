"""Regenerate the site QR code if your website address changes.
Usage:  pip install "qrcode[pil]"
        python tools/make_qr.py https://your-site.netlify.app/
(The payment QR in assets/img/upi-qr.png is your own Google Pay QR. Replace that image directly if it changes.)
"""
import sys, qrcode
from qrcode.constants import ERROR_CORRECT_M

q = qrcode.QRCode(error_correction=ERROR_CORRECT_M, box_size=10, border=2)
q.add_data(sys.argv[1]); q.make(fit=True)
q.make_image(fill_color="#40083F", back_color="white").resize((520, 520)).save("assets/img/site-qr.png")
print("Site QR updated.")

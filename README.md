# Yazh Digital Marketing Services – Digital vCard

A fast, mobile-first, SEO-ready digital business card. Plain HTML/CSS/JS, no build step.

## 1. Your details
Your details are already filled in `index.html` and `contact.vcf`
(name, phone/WhatsApp, email, Erode location, social links, services and prices).
To change any of them, edit those two files. The site address `https://yazhdigital.netlify.app`
also appears in `robots.txt` and `sitemap.xml`.

## 2. Gallery
Replace `assets/gallery/work-01.jpg` … `work-10.jpg` with your own square images
(800×800 recommended, keep the same names), and update the `alt` text.

## 3. QR codes
- Payment QR: `assets/img/upi-qr.png` (your Google Pay QR). Replace the image if it changes.
- "Show QR" for this card: `assets/img/site-qr.png`. Regenerate if the site address changes:
  `pip install "qrcode[pil]"` then `python tools/make_qr.py https://your-site.netlify.app/`

## 4. Deploy (GitHub + Netlify)
1. Create a GitHub repo and upload all files in this folder (keep the folder structure).
2. Netlify → Add new site → Import from GitHub → pick the repo.
   Build command: *(leave empty)* · Publish directory: `.`
3. Netlify → Site configuration → change site name to `yazhdigital` (or add your custom domain).
4. Forms: the Feedback and Enquiry forms work automatically with Netlify Forms.
   See submissions under Netlify → Forms, and add an email notification there.

## 5. SEO checklist after going live
- Add the site in Google Search Console and submit `/sitemap.xml`.
- Put the site link on your Google Business Profile, Instagram bio and WhatsApp Business profile.

#!/usr/bin/env python3
"""
WhatsApp QR codes for the sales kit's closing slide (/sales-kit, /en/sales-kit).

Each one opens WhatsApp with BrandKraf's number and the sales kit's message
(salesKitMessage() in src/data/salesKit.js, whatsappUrl() in src/data/office.js) in
that language, and is saved as public/sales-kit-media/whatsapp-qr-<lang>.svg.

Run from apps/web after changing the message or the WhatsApp number
(needs `pip install segno`):

    python3 tools/sales-kit-qr.py
"""
import json
import os
import subprocess

import segno

ROOT = os.getcwd()
OUT = os.path.join(ROOT, 'public', 'sales-kit-media')

# The links, built by the site's own code so they can't drift from the buttons.
JS = """
import { pathToFileURL } from 'url';
import path from 'path';
const kit = await import(pathToFileURL(path.join(process.cwd(), 'src/data/salesKit.js')).href);
const office = await import(pathToFileURL(path.join(process.cwd(), 'src/data/office.js')).href);
console.log(JSON.stringify({ ms: office.whatsappUrl(kit.salesKitMessage('ms')), en: office.whatsappUrl(kit.salesKitMessage('en')) }));
"""

urls = json.loads(subprocess.run(['node', '--input-type=module', '-e', JS], check=True, capture_output=True, text=True).stdout)
os.makedirs(OUT, exist_ok=True)
for lang, url in urls.items():
    qr = segno.make(url, error='m', micro=False)
    path = os.path.join(OUT, f'whatsapp-qr-{lang}.svg')
    # Dark modules on white with a quiet zone of 2; the page sets the size.
    qr.save(path, kind='svg', scale=1, border=2, dark='#07070c', light='#ffffff', xmldecl=False, nl=False, title='WhatsApp BrandKraf')
    print(f'{path}: version {qr.version}, {url}')

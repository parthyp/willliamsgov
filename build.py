#!/usr/bin/env python3
"""Assemble static pages: src/pages/*.html + shared header/footer -> ./*.html

Usage: python3 build.py
Each page starts with a front-matter block:
---
title: Page Title
description: Meta description
---
"""
import html, re
from pathlib import Path

ROOT = Path(__file__).parent
header = (ROOT / "src/partials/header.html").read_text()
footer = (ROOT / "src/partials/footer.html").read_text()

for page in sorted((ROOT / "src/pages").glob("*.html")):
    raw = page.read_text()
    m = re.match(r"---\n(.*?)\n---\n", raw, re.S)
    meta = dict(l.split(":", 1) for l in m.group(1).splitlines()) if m else {}
    body = raw[m.end():] if m else raw
    head = header.replace("{{title}}", html.escape(meta.get("title", "").strip())) \
                 .replace("{{description}}", html.escape(meta.get("description", "").strip()))
    # Mark the current page in the main nav
    head = head.replace(f'<a href="{page.name}">', f'<a href="{page.name}" aria-current="page">')
    (ROOT / page.name).write_text(head + body + footer)
    print("built", page.name)

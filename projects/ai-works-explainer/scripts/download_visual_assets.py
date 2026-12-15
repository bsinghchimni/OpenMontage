#!/usr/bin/env python3
"""Fetch a small, rights-documented Wikimedia Commons plate library for the film."""
import json, os, re, time
from urllib.parse import urlencode
from urllib.request import Request, urlopen

OUT = "projects/ai-works-explainer/visual-assets"
os.makedirs(OUT, exist_ok=True)
ASSETS = [
    ("datacenter.jpg", "File:Datacenter Server Racks (22370909788).jpg"),
    ("wafer.jpg", "File:Semiconductor Wafer of Microelectronics.jpg"),
    ("robot.jpg", "File:Robot arm operates machine in factory setting.jpg"),
    ("brain.jpg", "File:Brain MRI.jpg"),
]
ALLOWED = ("CC BY", "CC BY-SA", "Public domain", "CC0")
credits = []

def fetch_json(url):
    req = Request(url, headers={"User-Agent": "OpenMontage/1.0 (educational film; asset provenance recorded)"})
    with urlopen(req, timeout=45) as response:
        return json.loads(response.read().decode("utf-8"))

for filename, title in ASSETS:
    query = urlencode({
        "action": "query", "format": "json", "titles": title,
        "prop": "imageinfo", "iiprop": "url|extmetadata", "iiurlwidth": 1920
    })
    payload = fetch_json("https://commons.wikimedia.org/w/api.php?" + query)
    pages = payload.get("query", {}).get("pages", {})
    page = next(iter(pages.values()), {})
    if "imageinfo" not in page:
        raise RuntimeError(f"Missing Commons image: {title}")
    info = page["imageinfo"][0]
    meta = info.get("extmetadata", {})
    license_name = re.sub(r"<[^>]+>", "", meta.get("LicenseShortName", {}).get("value", "")).strip()
    if not any(x.lower() in license_name.lower() for x in ALLOWED):
        raise RuntimeError(f"Unapproved/unknown license for {title}: {license_name}")
    artist = re.sub(r"<[^>]+>", "", meta.get("Artist", {}).get("value", "Unknown author")).strip()
    source_page = meta.get("ObjectName", {}).get("value", title.replace("File:", ""))
    source_url = "https://commons.wikimedia.org/wiki/" + title.replace(" ", "_")
    license_url = meta.get("LicenseUrl", {}).get("value", "")
    image_url = info.get("thumburl") or info["url"]
    req = Request(image_url, headers={"User-Agent": "OpenMontage/1.0"})
    with urlopen(req, timeout=90) as response:
        data = response.read()
    if len(data) < 12000:
        raise RuntimeError(f"Downloaded image unexpectedly small: {title}")
    with open(os.path.join(OUT, filename), "wb") as f:
        f.write(data)
    credits.append({
        "file": filename, "commons_title": title, "author": artist,
        "license": license_name, "license_url": license_url,
        "source_page": source_url, "download_url": image_url,
        "modification": "Cropped/framed and color graded for the film."
    })
    print(f"Downloaded {filename}: {len(data)} bytes | {license_name} | {artist}")
    time.sleep(0.5)

with open(os.path.join(OUT, "credits.json"), "w", encoding="utf-8") as f:
    json.dump(credits, f, indent=2, ensure_ascii=False)
print(f"Prepared {len(credits)} licensed visual plates.")

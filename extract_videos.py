#!/usr/bin/env python3
"""
Extract image -> video mappings from WordPress XML export (Elementor data)
"""
import re
import json
import xml.etree.ElementTree as ET
from html import unescape

# Parse the XML
tree = ET.parse(r"C:\Users\Waiha\Downloads\saludqueinspira.WordPress.2026-06-20.xml")
root = tree.getroot()

# Namespace map
ns = {
    'wp': 'http://wordpress.org/export/1.2/',
    'content': 'http://purl.org/rss/1.0/modules/content/',
}

image_video_map = {}

# Find all items with _elementor_data meta
for item in root.findall('.//channel/item'):
    for meta in item.findall('.//wp:postmeta', ns):
        key_elem = meta.find('wp:meta_key', ns)
        val_elem = meta.find('wp:meta_value', ns)
        if key_elem is not None and key_elem.text == '_elementor_data' and val_elem is not None and val_elem.text:
            try:
                # The value is JSON-encoded HTML-encoded string
                elementor_json = unescape(val_elem.text)
                elementor_data = json.loads(elementor_json)
                
                # Recursively find media-carousel widgets
                def find_videos(obj):
                    if isinstance(obj, dict):
                        if obj.get('widgetType') == 'media-carousel':
                            settings = obj.get('settings', {})
                            slides = settings.get('slides', [])
                            for slide in slides:
                                image = slide.get('image', {})
                                video = slide.get('video', {})
                                img_url = image.get('url', '')
                                vid_url = video.get('url', '')
                                if img_url and vid_url:
                                    # Normalize image path
                                    match = re.search(r'wp-content/uploads/(.+)', img_url)
                                    if match:
                                        img_path = match.group(1)
                                        image_video_map[img_path] = vid_url
                        # Recurse
                        for v in obj.values():
                            find_videos(v)
                    elif isinstance(obj, list):
                        for item in obj:
                            find_videos(item)
                
                find_videos(elementor_data)
            except Exception as e:
                pass

# Also check _oembed meta values
for item in root.findall('.//channel/item'):
    for meta in item.findall('.//wp:postmeta', ns):
        key_elem = meta.find('wp:meta_key', ns)
        val_elem = meta.find('wp:meta_value', ns)
        if key_elem is not None and '_oembed' in (key_elem.text or '') and val_elem is not None and val_elem.text:
            # Extract YouTube URL from iframe
            iframe_match = re.search(r'src="https://www.youtube.com/embed/([^"?]+)', val_elem.text)
            if iframe_match:
                video_id = iframe_match.group(1)
                # We don't know which image this belongs to, but store it
                pass

# Print results
print(f"Found {len(image_video_map)} image-video mappings:")
for img, vid in sorted(image_video_map.items()):
    print(f"  {img} -> {vid}")

# Save to JSON
import os
output_path = os.path.join(os.path.dirname(__file__), 'image_video_map.json')
with open(output_path, 'w', encoding='utf-8') as f:
    json.dump(image_video_map, f, ensure_ascii=False, indent=2)
print(f"\nSaved to {output_path}")
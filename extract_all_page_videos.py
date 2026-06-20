#!/usr/bin/env python3
import re, json, xml.etree.ElementTree as ET
from html import unescape

tree = ET.parse(r"C:\Users\Waiha\Downloads\saludqueinspira.WordPress.2026-06-20.xml")
root = tree.getroot()
ns = {'wp': 'http://wordpress.org/export/1.2/'}
page_videos = {}

for item in root.findall('.//channel/item'):
    pt = item.find('wp:post_type', ns)
    if pt is not None and pt.text == 'page':
        name = item.find('wp:post_name', ns)
        title = item.find('title')
        pid = item.find('wp:post_id', ns)
        post_name = name.text if name is not None else ""
        post_title = title.text if title is not None else ""
        post_id = pid.text if pid is not None else ""
        for meta in item.findall('.//wp:postmeta', ns):
            key = meta.find('wp:meta_key', ns)
            val = meta.find('wp:meta_value', ns)
            if key is not None and key.text == '_elementor_data' and val is not None and val.text:
                try:
                    data = json.loads(unescape(val.text))
                    found_videos = []
                    def find(obj):
                        if isinstance(obj, dict):
                            if obj.get('widgetType') == 'media-carousel':
                                slides = obj.get('settings', {}).get('slides', [])
                                for s in slides:
                                    img = s.get('image', {}).get('url', '')
                                    vid = s.get('video', {}).get('url', '')
                                    if img and vid:
                                        m = re.search(r'wp-content/uploads/(.+)', img)
                                        if m:
                                            found_videos.append({'thumbnail': m.group(1), 'videoUrl': vid})
                            for v in obj.values():
                                find(v)
                        elif isinstance(obj, list):
                            for i in obj:
                                find(i)
                    find(data)
                    if found_videos:
                        page_videos[post_name] = {
                            'title': post_title,
                            'post_id': post_id,
                            'slug': post_name,
                            'videos': found_videos
                        }
                except:
                    pass

with open(r"C:\Users\Waiha\Saludqueinspira\page_videos.json", "w", encoding="utf-8") as f:
    json.dump(page_videos, f, ensure_ascii=False, indent=2)

print(f"Saved {len(page_videos)} pages with videos")
for slug, data in page_videos.items():
    print(f"  {slug} ({data['title']}): {len(data['videos'])} videos")
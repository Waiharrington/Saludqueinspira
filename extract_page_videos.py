#!/usr/bin/env python3
"""
Extract page/post title + image-video mappings from WordPress XML (Elementor data)
"""
import re
import json
import xml.etree.ElementTree as ET
from html import unescape

tree = ET.parse(r"C:\Users\Waiha\Downloads\saludqueinspira.WordPress.2026-06-20.xml")
root = tree.getroot()

ns = {
    'wp': 'http://wordpress.org/export/1.2/',
    'content': 'http://purl.org/rss/1.0/modules/content/',
}

page_videos = {}

for item in root.findall('.//channel/item'):
    # Get post title, type, name (slug)
    title_elem = item.find('title')
    post_type_elem = item.find('wp:post_type', ns)
    post_name_elem = item.find('wp:post_name', ns)
    post_id_elem = item.find('wp:post_id', ns)
    
    title = title_elem.text if title_elem is not None else ""
    post_type = post_type_elem.text if post_type_elem is not None else ""
    post_name = post_name_elem.text if post_name_elem is not None else ""
    post_id = post_id_elem.text if post_id_elem is not None else ""
    
    # Only process pages and posts (not attachments, nav_menu, etc)
    if post_type not in ['page', 'post']:
        continue
    
    # Find _elementor_data
    for meta in item.findall('.//wp:postmeta', ns):
        key_elem = meta.find('wp:meta_key', ns)
        val_elem = meta.find('wp:meta_value', ns)
        if key_elem is not None and key_elem.text == '_elementor_data' and val_elem is not None and val_elem.text:
            try:
                elementor_json = unescape(val_elem.text)
                elementor_data = json.loads(elementor_json)
                
                page_key = post_name or post_id or title
                if page_key not in page_videos:
                    page_videos[page_key] = {
                        'title': title,
                        'post_name': post_name,
                        'post_id': post_id,
                        'post_type': post_type,
                        'videos': {}
                    }
                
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
                                    match = re.search(r'wp-content/uploads/(.+)', img_url)
                                    if match:
                                        img_path = match.group(1)
                                        page_videos[page_key]['videos'][img_path] = vid_url
                        for v in obj.values():
                            find_videos(v)
                    elif isinstance(obj, list):
                        for item in obj:
                            find_videos(item)
                            
            except Exception as e:
                pass

# Print summary
for page_key, data in page_videos.items():
    if data['videos']:
        print(f"\n=== {data['title']} (slug: {data['post_name']}, id: {data['post_id']}) ===")
        for img, vid in data['videos'].items():
            print(f"  {img} -> {vid}")

# Save full data
with open(r"C:\Users\Waiha\Saludqueinspira\page_videos.json", "w", encoding="utf-8") as f:
    json.dump(page_videos, f, ensure_ascii=False, indent=2)

print(f"\n\nTotal pages with videos: {len([p for p in page_videos.values() if p['videos']])}")
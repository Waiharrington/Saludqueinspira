import xml.etree.ElementTree as ET
tree = ET.parse(r"C:\Users\Waiha\Downloads\saludqueinspira.WordPress.2026-06-20.xml")
root = tree.getroot()
ns = {'wp': 'http://wordpress.org/export/1.2/'}
for item in root.findall('.//channel/item'):
    pt = item.find('wp:post_type', ns)
    if pt is not None and pt.text == 'page':
        title = item.find('title')
        name = item.find('wp:post_name', ns)
        pid = item.find('wp:post_id', ns)
        title_text = title.text if title is not None else ""
        name_text = name.text if name is not None else ""
        pid_text = pid.text if pid is not None else ""
        print(f"{pid_text} | {name_text} | {title_text}")
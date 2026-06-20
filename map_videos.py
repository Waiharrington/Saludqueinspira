#!/usr/bin/env python3
import json

with open(r"C:\Users\Waiha\Saludqueinspira\image_video_map.json", "r", encoding="utf-8") as f:
    video_map = json.load(f)

current_images = [
    "2024/08/19.png",
    "2024/08/20.png", 
    "2024/06/21.png",
    "2024/06/dddd-4.png",
    "2024/06/dddd-5.png",
    "2024/08/23.png",
    "2024/08/Amarillo-Profesional-Gradiente-Desarrollo-de-App-Publicacion-de-Instagram-3.png",
]

for img in current_images:
    if img in video_map:
        url = video_map[img]
        if "youtube.com/watch?v=" in url:
            vid = url.split("watch?v=")[1].split("&")[0]
            embed = f"https://www.youtube.com/embed/{vid}"
        elif "youtu.be/" in url:
            vid = url.split("youtu.be/")[1].split("?")[0]
            embed = f"https://www.youtube.com/embed/{vid}"
        elif "youtube.com/shorts/" in url:
            vid = url.split("shorts/")[1].split("?")[0]
            embed = f"https://www.youtube.com/embed/{vid}"
        else:
            embed = url
        print(f'{img} -> {embed}')
    else:
        print(f'{img} NOT FOUND')
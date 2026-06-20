#!/usr/bin/env python3
"""
Generate condiciones.ts from page_videos.json with ALL real videos
"""
import json
import re

with open(r"C:\Users\Waiha\Saludqueinspira\page_videos.json", "r", encoding="utf-8") as f:
    page_videos = json.load(f)

def yt_to_embed(url):
    url = url.strip()
    m = re.search(r'youtube\.com/watch\?v=([^&]+)', url)
    if m: return f"https://www.youtube.com/embed/{m.group(1)}"
    m = re.search(r'youtu\.be/([^?]+)', url)
    if m: return f"https://www.youtube.com/embed/{m.group(1)}"
    m = re.search(r'youtube\.com/embed/([^"?]+)', url)
    if m: return f"https://www.youtube.com/embed/{m.group(1)}"
    m = re.search(r'youtube\.com/shorts/([^"?]+)', url)
    if m: return f"https://www.youtube.com/embed/{m.group(1)}"
    return url

def slug_to_name(slug):
    names = {
        "acido-urico-y-gota": "Ácido úrico y Gota",
        "alzheimer": "Alzheimer",
        "alergias": "Alergias",
        "alopecia": "Alopecia",
        "anemia": "Anemia",
        "asma": "Asma",
        "autismo": "Autismo",
        "bronquitis": "Bronquitis",
        "bajar-de-peso": "Bajar de Peso",
        "cancer": "Cáncer",
        "colitis": "Colitis",
        "convulsiones": "Convulsiones y Epilepsia",
        "corazon": "Insuficiencia cardíaca",
        "piedras": "Cálculos",
        "articulaciones": "Articulaciones deficientes",
        "dano-cerebral": "Daño cerebral",
        "dengue": "Dengue",
        "deportistas": "Deportistas",
        "diabetes": "Diabetes",
        "dientes": "Enfermedad bucal",
        "endometriosis": "Endometriosis",
        "embarazo": "Embarazo y fertilidad",
        "enfermedades-autoinmunes": "Enfermedades autoinmunes",
        "esquizofrenia": "Esquizofrenia",
        "estado-de-animo": "Salud mental",
        "fibromialgia": "Fibromialgia",
        "fracturas": "Fracturas",
        "gastritis": "Gastritis",
        "helicobacter-pylori": "Helicobacter pylori",
        "hemorroides": "Hemorroides",
        "herpes": "Herpes",
        "higado-graso": "Hígado graso",
        "hipertension": "Hipertensión",
        "la-vista": "Problemas visuales",
        "circulacion": "Mala circulación",
        "malestares-generales": "Malestares generales",
        "menopausia": "Menopausia",
        "paralisis-facial": "Parálisis facial",
        "parkinson": "Parkinson",
        "peritonitis": "Peritonitis",
        "problemas-en-la-piel": "Problemas en la piel",
        "problemas-renales": "Problemas renales",
        "prostata": "Próstata",
        "pulmones": "Pulmones",
        "quistes-y-miomas": "Quistes y miomas",
        "sensibilidad-quimica-multiple": "Sensibilidad química múltiple",
        "tendinitis": "Tendinitis",
        "tiroides": "Problemas en tiroides",
        "tumores": "Tumores",
        "ulceras": "Úlceras",
        "virus": "Virus",
    }
    return names.get(slug, slug.replace("-", " ").title())

todas_keys = [
    "acido-urico-y-gota", "alzheimer", "alergias", "alopecia", "anemia",
    "asma", "autismo", "bronquitis", "bajar-de-peso", "cancer", "colitis",
    "convulsiones", "corazon", "piedras", "articulaciones", "dano-cerebral",
    "dengue", "deportistas", "diabetes", "dientes", "endometriosis", "embarazo",
    "enfermedades-autoinmunes", "esquizofrenia", "estado-de-animo", "fibromialgia",
    "fracturas", "gastritis", "helicobacter-pylori", "hemorroides", "herpes",
    "higado-graso", "hipertension", "la-vista", "circulacion", "malestares-generales",
    "menopausia", "paralisis-facial", "parkinson", "peritonitis", "problemas-en-la-piel",
    "problemas-renales", "prostata", "pulmones", "quistes-y-miomas",
    "sensibilidad-quimica-multiple", "tendinitis", "tiroides", "tumores", "ulceras", "virus"
]

placeholder_img = "/2024/08/Amarillo-Profesional-Gradiente-Desarrollo-de-App-Publicacion-de-Instagram-3.png"
placeholder_vid = "https://www.youtube.com/embed/UBg6lY7aWPo"

lines = []
lines.append('export interface ItemMultimedia {')
lines.append('  thumbnail: string;')
lines.append('  videoUrl?: string;')
lines.append('}')
lines.append('')
lines.append('export interface Condicion {')
lines.append('  slug: string;')
lines.append('  nombre: string;')
lines.append('  descripcion: string;')
lines.append('  imagenes: ItemMultimedia[];')
lines.append('  meta: {')
lines.append('    title: string;')
lines.append('    description: string;')
lines.append('  };')
lines.append('}')
lines.append('')
lines.append('export const condicionesData: Condicion[] = [')

first = True
for slug in todas_keys:
    if not first:
        lines.append('  ,{')
    else:
        lines.append('  {')
    first = False

    nombre = slug_to_name(slug)
    page = page_videos.get(slug, {})
    videos = page.get('videos', [])

    lines.append(f'    slug: "{slug}",')
    lines.append(f'    nombre: "{nombre}",')
    lines.append(f'    descripcion: "Información y testimonios sobre {nombre.lower()}.",')
    lines.append(f'    imagenes: [')

    if videos:
        for i, v in enumerate(videos):
            thumb = "/" + v['thumbnail']
            vid = yt_to_embed(v['videoUrl'])
            comma = "," if i < len(videos) - 1 else ""
            lines.append(f'      {{ thumbnail: "{thumb}", videoUrl: "{vid}" }}{comma}')
    else:
        lines.append(f'      {{ thumbnail: "{placeholder_img}", videoUrl: "{placeholder_vid}" }}')

    lines.append(f'    ],')
    lines.append(f'    meta: {{')
    lines.append(f'      title: "{nombre} - Salud que inspira",')
    lines.append(f'      description: "Videos y testimonios sobre {nombre.lower()} y el Glutatión."')
    lines.append(f'    }}')
    lines.append(f'  }}')

lines.append('];')
lines.append('')
lines.append('export const todasLasCondicionesKeys = [')
for i, k in enumerate(todas_keys):
    comma = "," if i < len(todas_keys) - 1 else ""
    lines.append(f'  "{k}"{comma}')
lines.append('];')
lines.append('')
lines.append('export const condicionesCompletas: Condicion[] = condicionesData;')

output = "\n".join(lines)
with open(r"C:\Users\Waiha\Saludqueinspira\data\condiciones.ts", "w", encoding="utf-8") as f:
    f.write(output)

print(f"Generated condiciones.ts with {len(todas_keys)} conditions")
total_vids = sum(len(page_videos.get(k, {}).get('videos', [])) for k in todas_keys)
print(f"Total videos mapped: {total_vids}")
for slug in todas_keys:
    vids = len(page_videos.get(slug, {}).get('videos', []))
    status = f"{vids} videos" if vids > 0 else "placeholder"
    print(f"  {slug}: {status}")
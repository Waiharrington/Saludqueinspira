#!/usr/bin/env python3
"""Add infografia field to condiciones.ts"""
import re

infografia_map = {
    "acido-urico-y-gota": "/2024/08/ACIDO-URICO.png",
    "alzheimer": "/2024/08/ALZHEIMER.png",
    "alergias": "/2024/08/ALERGIAS.png",
    "alopecia": "/2024/08/ALOPECIA.png",
    "anemia": "/2024/08/ANEMIA.png",
    "asma": "/2024/08/ASMA-1.png",
    "autismo": "/2024/08/AUTISMO.png",
    "bronquitis": "/2024/08/BRONQUITIS.png",
    "bajar-de-peso": "/2024/09/SOBREPESO.png",
    "cancer": "/2024/08/CANCER-1.png",
    "colitis": "/2024/08/COLITIS.png",
    "convulsiones": "/2024/09/CONVULSIONES.png",
    "corazon": "/2024/08/PROBLEMAS-CARDIACOS.png",
    "piedras": "/2024/08/CALCULOS-RENALES.png",
    "articulaciones": "/2024/08/ARTRITIS-ARTROSIS-Y-ARTICULACIONES.png",
    "dano-cerebral": "/2024/08/EL-CEREBRO.png",
    "dengue": "/2024/08/DENGUE.png",
    "deportistas": "/2024/08/DEPORTISTAS.png",
    "diabetes": "/2024/08/DIABETES.png",
    "dientes": "/2024/08/ENFERMEDAD-BUCAL.png",
    "endometriosis": "/2024/08/ENDOMETRIOSIS.png",
    "embarazo": "/2024/08/FERTILIDAD.png",
    "enfermedades-autoinmunes": "/2024/08/ENFERMEDADES-AUTOINMUNES.png",
    "esquizofrenia": "/2024/08/ESQUIZOFRENIA.png",
    "estado-de-animo": "/2024/08/DEPRESION.png",
    "fibromialgia": "/2024/08/FIBROMIALGIA.png",
    "fracturas": "/2024/08/FRACTURAS.png",
    "gastritis": "/2024/08/GASTRITIS.png",
    "helicobacter-pylori": "/2024/08/HELICOBACTER-PILORY.png",
    "hemorroides": "/2024/08/HEMORROIDES.png",
    "herpes": "/2024/08/HERPES.png",
    "higado-graso": "/2024/08/HIGADO-GRASO.png",
    "hipertension": "/2024/08/HIPERTENSION.png",
    "la-vista": "/2024/08/PROBLEMAS-CON-LA-VISTA.png",
    "circulacion": "/2024/08/CIRCULACION.png",
    "malestares-generales": "/2024/08/ENVEJECIMIENTO-SALUDABLE.png",
    "menopausia": "/2024/08/MENOPAUSIA.png",
    "paralisis-facial": "/2024/08/PARALISIS-FACIAL.png",
    "parkinson": "/2024/08/PARKINSON.png",
    "peritonitis": "/2024/08/PERITONITIS.png",
    "problemas-en-la-piel": "/2024/08/PROBLEMAS-EN-LA-PIEL.png",
    "problemas-renales": "/2024/08/PROBLEMAS-RENALES-1.png",
    "prostata": "/2024/08/PROSTATA.png",
    "pulmones": "/2024/08/PROBLEMAS-RESPIRATORIOS.png",
    "quistes-y-miomas": "/2024/08/QUISTES-EN-OVARIOS.png",
    "sensibilidad-quimica-multiple": "/2024/08/SENSIBILIDAD-QUIMICA-MULTIPLE.png",
    "tendinitis": "/2024/08/TENDINITIS.png",
    "tiroides": "/2024/08/TIROIDES.png",
    "tumores": "/2024/08/NODULOS-O-TUMORES.png",
    "ulceras": "/2024/08/ULCERAS.png",
    "virus": "/2024/08/VPH.png",
}

with open(r"C:\Users\Waiha\Saludqueinspira\data\condiciones.ts", "r", encoding="utf-8") as f:
    content = f.read()

# 1. Add infografia to interface
content = content.replace(
    "  imagenes: ItemMultimedia[];\n  meta: {",
    "  imagenes: ItemMultimedia[];\n  infografia?: string;\n  meta: {"
)

# 2. Add infografia to each condition object
for slug, img_path in infografia_map.items():
    # Find the condition block and add infografia after imagenes array
    pattern = f'(slug: "{slug}",.*?imagenes: \\[.*?\\],)'
    match = re.search(pattern, content, re.DOTALL)
    if match:
        old = match.group(0)
        new = old + f'\n    infografia: "{img_path}",'
        content = content.replace(old, new)

with open(r"C:\Users\Waiha\Saludqueinspira\data\condiciones.ts", "w", encoding="utf-8") as f:
    f.write(content)

print("Added infografia field to all conditions")

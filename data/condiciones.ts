export interface ItemMultimedia {
  thumbnail: string;
  videoUrl?: string;
}

export interface Condicion {
  slug: string;
  nombre: string;
  descripcion: string;
  imagenes: ItemMultimedia[];
  meta: {
    title: string;
    description: string;
  };
}

export const condicionesData: Condicion[] = [
  {
    slug: "acido-urico-y-gota",
    nombre: "Ácido úrico y Gota",
    descripcion: "Información y testimonios sobre el manejo del ácido úrico elevado y los ataques de gota.",
    imagenes: [
      {
        thumbnail: "/2024/08/19.png",
        videoUrl: "https://www.youtube.com/embed/U1jJIAiPl-8"
      }
    ],
    meta: {
      title: "Ácido úrico y Gota - Salud que inspira",
      description: "Consejos, videos y testimonios médicos para mejorar y controlar el ácido úrico y la gota."
    }
  },
  {
    slug: "alzheimer",
    nombre: "Alzheimer",
    descripcion: "Apoyo e información científica sobre el cuidado del cerebro y el Alzheimer.",
    imagenes: [
      {
        thumbnail: "/2024/08/20.png",
        videoUrl: "https://www.youtube.com/embed/Z-IFfGp5VfU"
      }
    ],
    meta: {
      title: "Alzheimer - Salud que inspira",
      description: "Descubre testimonios médicos y de pacientes sobre el Alzheimer y la cisteína."
    }
  },
  {
    slug: "alergias",
    nombre: "Alergias",
    descripcion: "Fortalecimiento inmunitario frente a reacciones alérgicas comunes.",
    imagenes: [
      {
        thumbnail: "/2024/06/21.png",
        videoUrl: "https://www.youtube.com/embed/XpqHDUVM2bM"
      }
    ],
    meta: {
      title: "Alergias - Salud que inspira",
      description: "Cómo regular el sistema inmunológico frente a alergias respiratorias y cutáneas."
    }
  },
  {
    slug: "diabetes",
    nombre: "Diabetes",
    descripcion: "Regulación de glucosa, prevención de secuelas y testimonios de pacientes.",
    imagenes: [
      {
        thumbnail: "/2024/06/dddd-4.png",
        videoUrl: "https://www.youtube.com/embed/5h6Wl5Jlb_c"
      },
      {
        thumbnail: "/2024/06/dddd-5.png",
        videoUrl: "https://www.youtube.com/embed/RH1SHjUsRV8"
      }
    ],
    meta: {
      title: "Diabetes y Glutatión - Salud que inspira",
      description: "Información médica y testimonios de personas que controlaron su diabetes eficazmente."
    }
  },
  {
    slug: "hipertension",
    nombre: "Hipertensión",
    descripcion: "Salud cardiovascular, presión arterial y cuidado del sistema circulatorio.",
    imagenes: [
      {
        thumbnail: "/2024/08/23.png",
        videoUrl: "https://www.youtube.com/embed/tPADgdHlwcQ"
      }
    ],
    meta: {
      title: "Hipertensión Arterial - Salud que inspira",
      description: "Videos informativos sobre el control natural de la presión alta."
    }
  }
];

export const todasLasCondicionesKeys = [
  "acido-urico-y-gota",
  "alzheimer",
  "alergias",
  "alopecia",
  "anemia",
  "asma",
  "autismo",
  "bronquitis",
  "bajar-de-peso",
  "cancer",
  "colitis",
  "convulsiones",
  "corazon",
  "piedras",
  "articulaciones",
  "dano-cerebral",
  "dengue",
  "deportistas",
  "diabetes",
  "dientes",
  "endometriosis",
  "embarazo",
  "enfermedades-autoinmunes",
  "esquizofrenia",
  "estado-de-animo",
  "fibromialgia",
  "fracturas",
  "gastritis",
  "helicobacter-pylori",
  "hemorroides",
  "herpes",
  "higado-graso",
  "hipertension",
  "la-vista",
  "circulacion",
  "malestares-generales",
  "menopausia",
  "paralisis-facial",
  "parkinson",
  "peritonitis",
  "problemas-en-la-piel",
  "problemas-renales",
  "prostata",
  "pulmones",
  "quistes-y-miomas",
  "sensibilidad-quimica-multiple",
  "tendinitis",
  "tiroides",
  "tumores",
  "ulceras",
  "virus"
];

// Generar una lista completa dinámica si no están en condicionesData para evitar links rotos
export const condicionesCompletas: Condicion[] = todasLasCondicionesKeys.map(key => {
  const existente = condicionesData.find(c => c.slug === key);
  if (existente) return existente;
  
  // Si no está definido, creamos un placeholder agradable con imágenes locales
  const nombreLegible = key
    .split("-")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return {
    slug: key,
    nombre: nombreLegible,
    descripcion: `Información, videos y testimonios de especialistas sobre la prevención y tratamiento de ${nombreLegible}.`,
    imagenes: [
      {
        thumbnail: "/2024/08/Amarillo-Profesional-Gradiente-Desarrollo-de-App-Publicacion-de-Instagram-3.png",
        videoUrl: "https://www.youtube.com/embed/UBg6lY7aWPo"
      }
    ],
    meta: {
      title: `${nombreLegible} - Salud que inspira`,
      description: `Todo sobre ${nombreLegible} y el papel del Glutatión / Cisteína en la salud.`
    }
  };
});

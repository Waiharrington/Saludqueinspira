export interface ItemMultimedia {
  thumbnail: string;
  videoUrl?: string;
}

export interface Condicion {
  slug: string;
  nombre: string;
  descripcion: string;
  imagenes: ItemMultimedia[];
  infografia?: string;
  meta: {
    title: string;
    description: string;
  };
}

export const condicionesData: Condicion[] = [
  {
    slug: "acido-urico-y-gota",
    nombre: "Ácido úrico y Gota",
    descripcion: "Información y testimonios sobre ácido úrico y gota.",
    imagenes: [
      { thumbnail: "/2024/07/153.png", videoUrl: "https://www.youtube.com/embed/cwA2SUf3lHk" }
    ],
    infografia: "/2024/08/ACIDO-URICO.png",
    meta: {
      title: "Ácido úrico y Gota - Salud que inspira",
      description: "Videos y testimonios sobre ácido úrico y gota y el Glutatión."
    }
  }
  ,{
    slug: "alzheimer",
    nombre: "Alzheimer",
    descripcion: "Información y testimonios sobre alzheimer.",
    imagenes: [
      { thumbnail: "/2024/08/alzheimer-2.png", videoUrl: "https://www.youtube.com/embed/KGZAsIiH8Pk" },
      { thumbnail: "/2024/08/270.png", videoUrl: "https://www.youtube.com/embed/RbwvBgSJL1Y" },
      { thumbnail: "/2024/08/alzheimer-1.png", videoUrl: "https://www.youtube.com/embed/0gt_50PZFws" },
      { thumbnail: "/2024/08/272.png", videoUrl: "https://www.youtube.com/embed/PeB-zMCOvas" }
    ],
    infografia: "/2024/08/ALZHEIMER.png",
    meta: {
      title: "Alzheimer - Salud que inspira",
      description: "Videos y testimonios sobre alzheimer y el Glutatión."
    }
  }
  ,{
    slug: "alergias",
    nombre: "Alergias",
    descripcion: "Información y testimonios sobre alergias.",
    imagenes: [
      { thumbnail: "/2024/07/119.png", videoUrl: "https://www.youtube.com/embed/-iZ-RX6QPYQ" },
      { thumbnail: "/2024/07/120.png", videoUrl: "https://www.youtube.com/embed/ZzRHRW8BePY" },
      { thumbnail: "/2024/07/121.png", videoUrl: "https://www.youtube.com/embed/2B7YY8Iu7QQ" },
      { thumbnail: "/2024/07/122.png", videoUrl: "https://www.youtube.com/embed/LM6RETeaxjQ" },
      { thumbnail: "/2024/07/123.png", videoUrl: "https://www.youtube.com/embed/oMP6bngKgeI" },
      { thumbnail: "/2024/07/124.png", videoUrl: "https://www.youtube.com/embed/Ggmy4kuNwA4" }
    ],
    infografia: "/2024/08/ALERGIAS.png",
    meta: {
      title: "Alergias - Salud que inspira",
      description: "Videos y testimonios sobre alergias y el Glutatión."
    }
  }
  ,{
    slug: "alopecia",
    nombre: "Alopecia",
    descripcion: "Información y testimonios sobre alopecia.",
    imagenes: [
      { thumbnail: "/2024/07/145.png", videoUrl: "https://www.youtube.com/embed/nbex295o-Co" },
      { thumbnail: "/2024/09/149.png", videoUrl: "https://www.youtube.com/embed/Yt3vrPS_Mis" },
      { thumbnail: "/2024/09/150.png", videoUrl: "https://www.youtube.com/embed/vgIZSGX5IjU" }
    ],
    infografia: "/2024/08/ALOPECIA.png",
    meta: {
      title: "Alopecia - Salud que inspira",
      description: "Videos y testimonios sobre alopecia y el Glutatión."
    }
  }
  ,{
    slug: "anemia",
    nombre: "Anemia",
    descripcion: "Información y testimonios sobre anemia.",
    imagenes: [
      { thumbnail: "/2024/07/117-1.png", videoUrl: "https://www.youtube.com/embed/JJ8d_Dj97I0" },
      { thumbnail: "/2024/09/120.png", videoUrl: "https://www.youtube.com/embed/8AeunL0Z7mM" },
      { thumbnail: "/2024/09/121.png", videoUrl: "https://www.youtube.com/embed/y6ypiIcqcYE" },
      { thumbnail: "/2024/09/122.png", videoUrl: "https://www.youtube.com/embed/N44zBs39uec" }
    ],
    infografia: "/2024/08/ANEMIA.png",
    meta: {
      title: "Anemia - Salud que inspira",
      description: "Videos y testimonios sobre anemia y el Glutatión."
    }
  }
  ,{
    slug: "asma",
    nombre: "Asma",
    descripcion: "Información y testimonios sobre asma.",
    imagenes: [
      { thumbnail: "/2024/07/asma1.png", videoUrl: "https://www.youtube.com/embed/oMP6bngKgeI" },
      { thumbnail: "/2024/07/63.png", videoUrl: "https://www.youtube.com/embed/7SEi8uhuGPw" },
      { thumbnail: "/2024/07/64.png", videoUrl: "https://www.youtube.com/embed/fqXGg3MVABQ" },
      { thumbnail: "/2024/07/65.png", videoUrl: "https://www.youtube.com/embed/ZNn95zbhlqg" }
    ],
    infografia: "/2024/08/ASMA-1.png",
    meta: {
      title: "Asma - Salud que inspira",
      description: "Videos y testimonios sobre asma y el Glutatión."
    }
  }
  ,{
    slug: "autismo",
    nombre: "Autismo",
    descripcion: "Información y testimonios sobre autismo.",
    imagenes: [
      { thumbnail: "/2024/07/248.png", videoUrl: "https://www.youtube.com/embed/GloG-9rmN6E" },
      { thumbnail: "/2024/07/249.png", videoUrl: "https://www.youtube.com/embed/12vfcGYn0Kk" },
      { thumbnail: "/2024/07/250.png", videoUrl: "https://www.youtube.com/embed/8UgDwa3D5f0" },
      { thumbnail: "/2024/07/251.png", videoUrl: "https://www.youtube.com/embed/rdKhqbqnVQw" }
    ],
    infografia: "/2024/08/AUTISMO.png",
    meta: {
      title: "Autismo - Salud que inspira",
      description: "Videos y testimonios sobre autismo y el Glutatión."
    }
  }
  ,{
    slug: "bronquitis",
    nombre: "Bronquitis",
    descripcion: "Información y testimonios sobre bronquitis.",
    imagenes: [
      { thumbnail: "/2024/07/Amarillo-Profesional-Gradiente-Desarrollo-de-App-Publicacion-de-Instagram-2.png", videoUrl: "https://www.youtube.com/embed/ZzRHRW8BePY" },
      { thumbnail: "/2024/09/Amarillo-Profesional-Gradiente-Desarrollo-de-App-Publicacion-de-Instagram-6.png", videoUrl: "https://www.youtube.com/embed/7InutfTvavc" }
    ],
    infografia: "/2024/08/BRONQUITIS.png",
    meta: {
      title: "Bronquitis - Salud que inspira",
      description: "Videos y testimonios sobre bronquitis y el Glutatión."
    }
  }
  ,{
    slug: "bajar-de-peso",
    nombre: "Bajar de Peso",
    descripcion: "Información y testimonios sobre bajar de peso.",
    imagenes: [
      { thumbnail: "/2024/09/peso1.png", videoUrl: "https://www.youtube.com/embed/pNyPngZvFj0" },
      { thumbnail: "/2024/09/peso2.png", videoUrl: "https://www.youtube.com/embed/J7oLT198b5Q" }
    ],
    infografia: "/2024/09/SOBREPESO.png",
    meta: {
      title: "Bajar de Peso - Salud que inspira",
      description: "Videos y testimonios sobre bajar de peso y el Glutatión."
    }
  }
  ,{
    slug: "cancer",
    nombre: "Cáncer",
    descripcion: "Información y testimonios sobre cáncer.",
    imagenes: [
      { thumbnail: "/2024/06/Amarillo-Profesional-Gradiente-Desarrollo-de-App-Publicacion-de-Instagram.png", videoUrl: "https://www.youtube.com/embed/jDJCgWgGdGc" },
      { thumbnail: "/2024/08/Amarillo-Profesional-Gradiente-Desarrollo-de-App-Publicacion-de-Instagram-1-1.png", videoUrl: "https://www.youtube.com/embed/W7cdUO_lSI8" },
      { thumbnail: "/2024/08/Amarillo-Profesional-Gradiente-Desarrollo-de-App-Publicacion-de-Instagram-2-1.png", videoUrl: "https://www.youtube.com/embed/crjDYYt9600" },
      { thumbnail: "/2024/06/pulmon.png", videoUrl: "https://www.youtube.com/embed/az34yFStQAk" },
      { thumbnail: "/2024/06/rinon.png", videoUrl: "https://www.youtube.com/embed/fqjlhOtVDJ4" },
      { thumbnail: "/2024/06/colon.png", videoUrl: "https://www.youtube.com/embed/PaRTyZ7HBx8" },
      { thumbnail: "/2024/09/Amarillo-Profesional-Gradiente-Desarrollo-de-App-Publicacion-de-Instagram-5.png", videoUrl: "https://www.youtube.com/embed/UrCRkejJsg0" },
      { thumbnail: "/2024/06/11.png", videoUrl: "https://www.youtube.com/embed/gb8NiqqhsA0" },
      { thumbnail: "/2024/06/12.png", videoUrl: "https://www.youtube.com/embed/DTbvi3J_RSc" },
      { thumbnail: "/2024/06/13.png", videoUrl: "https://www.youtube.com/embed/k9ixwTEaO34" },
      { thumbnail: "/2024/06/14.png", videoUrl: "https://www.youtube.com/embed/E0OjEX8aXUU" },
      { thumbnail: "/2024/06/15.png", videoUrl: "https://www.youtube.com/embed/QAGcAIbDT4A" },
      { thumbnail: "/2024/06/16.png", videoUrl: "https://www.youtube.com/embed/JYoRt7rqzQU" },
      { thumbnail: "/2024/06/17.png", videoUrl: "https://www.youtube.com/embed/zNUx2YSZ3FM" },
      { thumbnail: "/2024/06/18.png", videoUrl: "https://www.youtube.com/embed/zSoZGB9rjjo" },
      { thumbnail: "/2024/06/8-1.png", videoUrl: "https://www.youtube.com/embed/_y5SsecXrKc" },
      { thumbnail: "/2024/06/9.png", videoUrl: "https://www.youtube.com/embed/NVwyGxXvL34" }
    ],
    infografia: "/2024/08/CANCER-1.png",
    meta: {
      title: "Cáncer - Salud que inspira",
      description: "Videos y testimonios sobre cáncer y el Glutatión."
    }
  }
  ,{
    slug: "colitis",
    nombre: "Colitis",
    descripcion: "Información y testimonios sobre colitis.",
    imagenes: [
      { thumbnail: "/2024/07/160.png", videoUrl: "https://www.youtube.com/embed/-iZ-RX6QPYQ" },
      { thumbnail: "/2024/07/161.png", videoUrl: "https://www.youtube.com/embed/2YtDPoiIM-g" },
      { thumbnail: "/2024/07/162.png", videoUrl: "https://www.youtube.com/embed/fstLuMK22gE" },
      { thumbnail: "/2024/09/Amarillo-Profesional-Gradiente-Desarrollo-de-App-Publicacion-de-Instagram-7.png", videoUrl: "https://www.youtube.com/embed/JvosbP_nJdc" }
    ],
    infografia: "/2024/08/COLITIS.png",
    meta: {
      title: "Colitis - Salud que inspira",
      description: "Videos y testimonios sobre colitis y el Glutatión."
    }
  }
  ,{
    slug: "convulsiones",
    nombre: "Convulsiones y Epilepsia",
    descripcion: "Información y testimonios sobre convulsiones y epilepsia.",
    imagenes: [
      { thumbnail: "/2024/07/143.png", videoUrl: "https://www.youtube.com/embed/PrOPi0wHKXQ" },
      { thumbnail: "/2024/09/151.png", videoUrl: "https://www.youtube.com/embed/AWobLcBGSMw" },
      { thumbnail: "/2024/09/152.png", videoUrl: "https://www.youtube.com/embed/-vZvBSPDoz8" },
      { thumbnail: "/2024/09/155.png", videoUrl: "https://www.youtube.com/embed/64vmRrWQHm4" },
      { thumbnail: "/2024/09/154.png", videoUrl: "https://www.youtube.com/embed/19Hm20XROjw" },
      { thumbnail: "/2024/09/153.png", videoUrl: "https://www.youtube.com/embed/ZWRBzz6aIDM" }
    ],
    infografia: "/2024/09/CONVULSIONES.png",
    meta: {
      title: "Convulsiones y Epilepsia - Salud que inspira",
      description: "Videos y testimonios sobre convulsiones y epilepsia y el Glutatión."
    }
  }
  ,{
    slug: "corazon",
    nombre: "Insuficiencia cardíaca",
    descripcion: "Información y testimonios sobre insuficiencia cardíaca.",
    imagenes: [
      { thumbnail: "/2024/07/86.png", videoUrl: "https://www.youtube.com/embed/6MY-U95CW78" },
      { thumbnail: "/2024/07/87.png", videoUrl: "https://www.youtube.com/embed/nbex295o-Co" },
      { thumbnail: "/2024/07/88.png", videoUrl: "https://www.youtube.com/embed/4i1BW_ADQuI" },
      { thumbnail: "/2024/07/89.png", videoUrl: "https://www.youtube.com/embed/oXTFt9-Cdrg" }
    ],
    infografia: "/2024/08/PROBLEMAS-CARDIACOS.png",
    meta: {
      title: "Insuficiencia cardíaca - Salud que inspira",
      description: "Videos y testimonios sobre insuficiencia cardíaca y el Glutatión."
    }
  }
  ,{
    slug: "piedras",
    nombre: "Cálculos",
    descripcion: "Información y testimonios sobre cálculos.",
    imagenes: [
      { thumbnail: "/2024/07/169.png", videoUrl: "https://www.youtube.com/embed/z6APz4C6SA4" },
      { thumbnail: "/2024/07/170.png", videoUrl: "https://www.youtube.com/embed/YA00qCVR4Z0" },
      { thumbnail: "/2024/07/171.png", videoUrl: "https://www.youtube.com/embed/y6ypiIcqcYE" },
      { thumbnail: "/2024/09/Amarillo-Profesional-Gradiente-Desarrollo-de-App-Publicacion-de-Instagram-8.png", videoUrl: "https://www.youtube.com/embed/GuI-ty5RjQ8" }
    ],
    infografia: "/2024/08/CALCULOS-RENALES.png",
    meta: {
      title: "Cálculos - Salud que inspira",
      description: "Videos y testimonios sobre cálculos y el Glutatión."
    }
  }
  ,{
    slug: "articulaciones",
    nombre: "Articulaciones deficientes",
    descripcion: "Información y testimonios sobre articulaciones deficientes.",
    imagenes: [
      { thumbnail: "/2024/07/217.png", videoUrl: "https://www.youtube.com/embed/M8L6ALUfL_k" },
      { thumbnail: "/2024/07/218.png", videoUrl: "https://www.youtube.com/embed/fjlhvCw4qlI" },
      { thumbnail: "/2024/07/219.png", videoUrl: "https://www.youtube.com/embed/Jy_Kpgj7yC4" },
      { thumbnail: "/2024/07/220.png", videoUrl: "https://www.youtube.com/embed/ivmS1T8HFUM" },
      { thumbnail: "/2024/07/221.png", videoUrl: "https://www.youtube.com/embed/vZyRvcfZuBE" },
      { thumbnail: "/2024/07/222.png", videoUrl: "https://www.youtube.com/embed/UqT1i-K8J3M" },
      { thumbnail: "/2024/07/223.png", videoUrl: "https://www.youtube.com/embed/-yu0MJLgmtA" },
      { thumbnail: "/2024/07/224.png", videoUrl: "https://www.youtube.com/embed/pbt0sZmUb2g" },
      { thumbnail: "/2024/07/225.png", videoUrl: "https://www.youtube.com/embed/9wu-040ybro" },
      { thumbnail: "/2024/07/226.png", videoUrl: "https://www.youtube.com/embed/EJ_W079R6d8" },
      { thumbnail: "/2024/07/227.png", videoUrl: "https://www.youtube.com/embed/YGFzFya2urs" },
      { thumbnail: "/2024/07/228.png", videoUrl: "https://www.youtube.com/embed/RTWJBYzmEQk" },
      { thumbnail: "/2024/07/229.png", videoUrl: "https://www.youtube.com/embed/KrMZ-UEWpA0" },
      { thumbnail: "/2024/07/230.png", videoUrl: "https://www.youtube.com/embed/MKbCcxJNoLE" },
      { thumbnail: "/2024/07/231.png", videoUrl: "https://www.youtube.com/embed/nV7pkNd_cZ8" },
      { thumbnail: "/2024/07/232.png", videoUrl: "https://www.youtube.com/embed/l-SIAi3A-N8" },
      { thumbnail: "/2024/07/233.png", videoUrl: "https://www.youtube.com/embed/0H0-p2Bk8nk" },
      { thumbnail: "/2024/07/234.png", videoUrl: "https://www.youtube.com/embed/Tj1Vf96dSHQ" },
      { thumbnail: "/2024/07/235.png", videoUrl: "https://www.youtube.com/embed/Ll-sn-IxwR0" },
      { thumbnail: "/2024/07/236.png", videoUrl: "https://www.youtube.com/embed/UwsVURGLneo" },
      { thumbnail: "/2024/07/237.png", videoUrl: "https://www.youtube.com/embed/PmoPSzOlax0" },
      { thumbnail: "/2024/07/238.png", videoUrl: "https://www.youtube.com/embed/fT5OzpyPta8" },
      { thumbnail: "/2024/07/240.png", videoUrl: "https://www.youtube.com/embed/HbsdnzZUonk" },
      { thumbnail: "/2024/07/241.png", videoUrl: "https://www.youtube.com/embed/-iZ-RX6QPYQ" },
      { thumbnail: "/2024/07/242.png", videoUrl: "https://www.youtube.com/embed/xuXYkMolaWo" },
      { thumbnail: "/2024/07/243.png", videoUrl: "https://www.youtube.com/embed/KzQXKxQW3js" }
    ],
    infografia: "/2024/08/ARTRITIS-ARTROSIS-Y-ARTICULACIONES.png",
    meta: {
      title: "Articulaciones deficientes - Salud que inspira",
      description: "Videos y testimonios sobre articulaciones deficientes y el Glutatión."
    }
  }
  ,{
    slug: "dano-cerebral",
    nombre: "Daño cerebral",
    descripcion: "Información y testimonios sobre daño cerebral.",
    imagenes: [
      { thumbnail: "/2024/07/147.png", videoUrl: "https://www.youtube.com/embed/G62VrUvSo10" },
      { thumbnail: "/2024/07/148.png", videoUrl: "https://www.youtube.com/embed/ZU40WCZ9h1o" },
      { thumbnail: "/2024/07/149.png", videoUrl: "https://www.youtube.com/embed/d0CzCyjW3xo" },
      { thumbnail: "/2024/09/Amarillo-Profesional-Gradiente-Desarrollo-de-App-Publicacion-de-Instagram-9.png", videoUrl: "https://www.youtube.com/embed/XawWoNtXWZc" },
      { thumbnail: "/2024/09/165.png", videoUrl: "https://www.youtube.com/embed/Cav1tz9sB2A" },
      { thumbnail: "/2024/09/166.png", videoUrl: "https://www.youtube.com/embed/4iJy1jeasCI" },
      { thumbnail: "/2024/09/167.png", videoUrl: "https://www.youtube.com/embed/6Mh4ZJgy6vI" }
    ],
    infografia: "/2024/08/EL-CEREBRO.png",
    meta: {
      title: "Daño cerebral - Salud que inspira",
      description: "Videos y testimonios sobre daño cerebral y el Glutatión."
    }
  }
  ,{
    slug: "dengue",
    nombre: "Dengue",
    descripcion: "Información y testimonios sobre dengue.",
    imagenes: [
      { thumbnail: "/2024/07/71.png", videoUrl: "https://www.youtube.com/embed/_eoAt_F2_JY" },
      { thumbnail: "/2024/09/Amarillo-Profesional-Gradiente-Desarrollo-de-App-Publicacion-de-Instagram-10.png", videoUrl: "https://www.youtube.com/embed/N8X6Q7PXess" }
    ],
    infografia: "/2024/08/DENGUE.png",
    meta: {
      title: "Dengue - Salud que inspira",
      description: "Videos y testimonios sobre dengue y el Glutatión."
    }
  }
  ,{
    slug: "deportistas",
    nombre: "Deportistas",
    descripcion: "Información y testimonios sobre deportistas.",
    imagenes: [
      { thumbnail: "/2024/07/260.png", videoUrl: "https://www.youtube.com/embed/vvx7RmbmYuw" },
      { thumbnail: "/2024/09/283.png", videoUrl: "https://www.youtube.com/embed/iJ8i_2yIzWg" },
      { thumbnail: "/2024/09/284.png", videoUrl: "https://www.youtube.com/embed/ghlWo0V29iE" },
      { thumbnail: "/2024/08/Amarillo-Profesional-Gradiente-Desarrollo-de-App-Publicacion-de-Instagram-1.png", videoUrl: "https://www.youtube.com/embed/3J750G58I4Q" },
      { thumbnail: "/2024/07/264.png", videoUrl: "https://www.youtube.com/embed/_eQQuRpgef4" },
      { thumbnail: "/2024/07/265.png", videoUrl: "https://www.youtube.com/embed/H_vZLwOtj2U" }
    ],
    infografia: "/2024/08/DEPORTISTAS.png",
    meta: {
      title: "Deportistas - Salud que inspira",
      description: "Videos y testimonios sobre deportistas y el Glutatión."
    }
  }
  ,{
    slug: "diabetes",
    nombre: "Diabetes",
    descripcion: "Información y testimonios sobre diabetes.",
    imagenes: [
      { thumbnail: "/2024/06/dddd-4.png", videoUrl: "https://www.youtube.com/embed/5h6Wl5Jlb_c" },
      { thumbnail: "/2024/06/dddd-5.png", videoUrl: "https://www.youtube.com/embed/RH1SHjUsRV8" },
      { thumbnail: "/2024/06/dddd-6.png", videoUrl: "https://www.youtube.com/embed/LNExsFnBB98" },
      { thumbnail: "/2024/06/dddd-7.png", videoUrl: "https://www.youtube.com/embed/qDjZ8pi3qd8" },
      { thumbnail: "/2024/06/dddd-8.png", videoUrl: "https://www.youtube.com/embed/Zne8UlC0l98" },
      { thumbnail: "/2024/07/39.png", videoUrl: "https://www.youtube.com/embed/8AeunL0Z7mM" },
      { thumbnail: "/2024/07/40.png", videoUrl: "https://www.youtube.com/embed/f4AAnmQdxjU" },
      { thumbnail: "/2024/06/dddd-1.png", videoUrl: "https://www.youtube.com/embed/mbfxIQJKK5Y" },
      { thumbnail: "/2024/06/dddd-2.png", videoUrl: "https://www.youtube.com/embed/9qAccrlQ_Bw" },
      { thumbnail: "/2024/06/dddd-3.png", videoUrl: "https://www.youtube.com/embed/WxiQGnW1r88" }
    ],
    infografia: "/2024/08/DIABETES.png",
    meta: {
      title: "Diabetes - Salud que inspira",
      description: "Videos y testimonios sobre diabetes y el Glutatión."
    }
  }
  ,{
    slug: "dientes",
    nombre: "Enfermedad bucal",
    descripcion: "Información y testimonios sobre enfermedad bucal.",
    imagenes: [
      { thumbnail: "/2024/07/173.png", videoUrl: "https://www.youtube.com/embed/Nz5cr0bjwSo" },
      { thumbnail: "/2024/09/Amarillo-Profesional-Gradiente-Desarrollo-de-App-Publicacion-de-Instagram-11.png", videoUrl: "https://www.youtube.com/embed/ggCiFTheiww" }
    ],
    infografia: "/2024/08/ENFERMEDAD-BUCAL.png",
    meta: {
      title: "Enfermedad bucal - Salud que inspira",
      description: "Videos y testimonios sobre enfermedad bucal y el Glutatión."
    }
  }
  ,{
    slug: "endometriosis",
    nombre: "Endometriosis",
    descripcion: "Información y testimonios sobre endometriosis.",
    imagenes: [
      { thumbnail: "/2024/07/81.png", videoUrl: "https://www.youtube.com/embed/ZzRHRW8BePY" }
    ],
    infografia: "/2024/08/ENDOMETRIOSIS.png",
    meta: {
      title: "Endometriosis - Salud que inspira",
      description: "Videos y testimonios sobre endometriosis y el Glutatión."
    }
  }
  ,{
    slug: "embarazo",
    nombre: "Embarazo y fertilidad",
    descripcion: "Información y testimonios sobre embarazo y fertilidad.",
    imagenes: [
      { thumbnail: "/2024/07/76.png", videoUrl: "https://www.youtube.com/embed/ouYxJzW77gw" },
      { thumbnail: "/2024/09/Amarillo-Profesional-Gradiente-Desarrollo-de-App-Publicacion-de-Instagram-12.png", videoUrl: "https://www.youtube.com/embed/6FDgDKPeRGE" },
      { thumbnail: "/2024/09/Amarillo-Profesional-Gradiente-Desarrollo-de-App-Publicacion-de-Instagram-13.png", videoUrl: "https://www.youtube.com/embed/mbBZ53e5qfU" },
      { thumbnail: "/2024/07/79.png", videoUrl: "https://www.youtube.com/embed/NdXG3wt2uMM" },
      { thumbnail: "/2024/09/Amarillo-Profesional-Gradiente-Desarrollo-de-App-Publicacion-de-Instagram-14.png", videoUrl: "https://www.youtube.com/embed/o9hl8d4iF_Q" }
    ],
    infografia: "/2024/08/FERTILIDAD.png",
    meta: {
      title: "Embarazo y fertilidad - Salud que inspira",
      description: "Videos y testimonios sobre embarazo y fertilidad y el Glutatión."
    }
  }
  ,{
    slug: "enfermedades-autoinmunes",
    nombre: "Enfermedades autoinmunes",
    descripcion: "Información y testimonios sobre enfermedades autoinmunes.",
    imagenes: [
      { thumbnail: "/2024/07/184.png", videoUrl: "https://www.youtube.com/embed/ckpqQ7D9GRE" },
      { thumbnail: "/2024/07/185.png", videoUrl: "https://www.youtube.com/embed/QNbnhr-LpqI" },
      { thumbnail: "/2024/07/186.png", videoUrl: "https://www.youtube.com/embed/OOw8lXkEf9k" },
      { thumbnail: "/2024/07/187.png", videoUrl: "https://www.youtube.com/embed/2esSf9gQd4M" },
      { thumbnail: "/2024/07/188.png", videoUrl: "https://www.youtube.com/embed/aNvpHtLperc" },
      { thumbnail: "/2024/07/189.png", videoUrl: "https://www.youtube.com/embed/YeUDTRwkJlc" },
      { thumbnail: "/2024/07/190.png", videoUrl: "https://www.youtube.com/embed/Oslmve4XGvY" },
      { thumbnail: "/2024/07/191.png", videoUrl: "https://www.youtube.com/embed/Cnou4DOm4GY" },
      { thumbnail: "/2024/07/192.png", videoUrl: "https://www.youtube.com/embed/rMLqrrTQPk0" },
      { thumbnail: "/2024/07/193.png", videoUrl: "https://www.youtube.com/embed/n5kx_xj15sQ" },
      { thumbnail: "/2024/07/194.png", videoUrl: "https://www.youtube.com/embed/cFRApqjikZw" },
      { thumbnail: "/2024/07/195.png", videoUrl: "https://www.youtube.com/embed/nC8Sr0mqOd8" },
      { thumbnail: "/2024/07/192.png", videoUrl: "https://www.youtube.com/embed/5IoO1yJYzMg" }
    ],
    infografia: "/2024/08/ENFERMEDADES-AUTOINMUNES.png",
    meta: {
      title: "Enfermedades autoinmunes - Salud que inspira",
      description: "Videos y testimonios sobre enfermedades autoinmunes y el Glutatión."
    }
  }
  ,{
    slug: "esquizofrenia",
    nombre: "Esquizofrenia",
    descripcion: "Información y testimonios sobre esquizofrenia.",
    imagenes: [
      { thumbnail: "/2024/07/91.png", videoUrl: "https://www.youtube.com/embed/o9P8r9oeEsE" }
    ],
    infografia: "/2024/08/ESQUIZOFRENIA.png",
    meta: {
      title: "Esquizofrenia - Salud que inspira",
      description: "Videos y testimonios sobre esquizofrenia y el Glutatión."
    }
  }
  ,{
    slug: "estado-de-animo",
    nombre: "Salud mental",
    descripcion: "Información y testimonios sobre salud mental.",
    imagenes: [
      { thumbnail: "/2024/07/100.png", videoUrl: "https://www.youtube.com/embed/Aq-jtl9UNTc" },
      { thumbnail: "/2024/07/101.png", videoUrl: "https://www.youtube.com/embed/kZz2-t_0jMg" },
      { thumbnail: "/2024/09/107.png", videoUrl: "https://www.youtube.com/embed/83NRGYNKQIQ" },
      { thumbnail: "/2024/09/108.png", videoUrl: "https://www.youtube.com/embed/6GE5zhejaPI" }
    ],
    infografia: "/2024/08/DEPRESION.png",
    meta: {
      title: "Salud mental - Salud que inspira",
      description: "Videos y testimonios sobre salud mental y el Glutatión."
    }
  }
  ,{
    slug: "fibromialgia",
    nombre: "Fibromialgia",
    descripcion: "Información y testimonios sobre fibromialgia.",
    imagenes: [
      { thumbnail: "/2024/07/208.png", videoUrl: "https://www.youtube.com/embed/td_x7qfKiq0" },
      { thumbnail: "/2024/07/209.png", videoUrl: "https://www.youtube.com/embed/UMSbHvIk_XY" },
      { thumbnail: "/2024/07/210.png", videoUrl: "https://www.youtube.com/embed/Z4TeGutZDSA" },
      { thumbnail: "/2024/07/211.png", videoUrl: "https://www.youtube.com/embed/da7Se9KHi8k" },
      { thumbnail: "/2024/07/212.png", videoUrl: "https://www.youtube.com/embed/p95P6X2gOf4" },
      { thumbnail: "/2024/07/213.png", videoUrl: "https://www.youtube.com/embed/-NyNQ95zF78" },
      { thumbnail: "/2024/07/214.png", videoUrl: "https://www.youtube.com/embed/UIdO6X41yeg" },
      { thumbnail: "/2024/07/215.png", videoUrl: "https://www.youtube.com/embed/19Hm20XROjw" }
    ],
    infografia: "/2024/08/FIBROMIALGIA.png",
    meta: {
      title: "Fibromialgia - Salud que inspira",
      description: "Videos y testimonios sobre fibromialgia y el Glutatión."
    }
  }
  ,{
    slug: "fracturas",
    nombre: "Fracturas",
    descripcion: "Información y testimonios sobre fracturas.",
    imagenes: [
      { thumbnail: "/2024/07/69.png", videoUrl: "https://www.youtube.com/embed/yXS-i2OLssk" },
      { thumbnail: "/2024/07/245.png", videoUrl: "https://www.youtube.com/embed/vZyRvcfZuBE" },
      { thumbnail: "/2024/07/246.png", videoUrl: "https://www.youtube.com/embed/fT5OzpyPta8" },
      { thumbnail: "/2024/09/Amarillo-Profesional-Gradiente-Desarrollo-de-App-Publicacion-de-Instagram-3-1.png", videoUrl: "https://www.youtube.com/embed/TNQtJ3SwjHw" }
    ],
    infografia: "/2024/08/FRACTURAS.png",
    meta: {
      title: "Fracturas - Salud que inspira",
      description: "Videos y testimonios sobre fracturas y el Glutatión."
    }
  }
  ,{
    slug: "gastritis",
    nombre: "Gastritis",
    descripcion: "Información y testimonios sobre gastritis.",
    imagenes: [
      { thumbnail: "/2024/07/137.png", videoUrl: "https://www.youtube.com/embed/g48u-6tF8RQ" },
      { thumbnail: "/2024/09/Amarillo-Profesional-Gradiente-Desarrollo-de-App-Publicacion-de-Instagram-4-1.png", videoUrl: "https://www.youtube.com/embed/VgMByTowJhQ" }
    ],
    infografia: "/2024/08/GASTRITIS.png",
    meta: {
      title: "Gastritis - Salud que inspira",
      description: "Videos y testimonios sobre gastritis y el Glutatión."
    }
  }
  ,{
    slug: "helicobacter-pylori",
    nombre: "Helicobacter pylori",
    descripcion: "Información y testimonios sobre helicobacter pylori.",
    imagenes: [
      { thumbnail: "/2024/07/126.png", videoUrl: "https://www.youtube.com/embed/S__ic_9jOPk" },
      { thumbnail: "/2024/09/Amarillo-Profesional-Gradiente-Desarrollo-de-App-Publicacion-de-Instagram-5-1.png", videoUrl: "https://www.youtube.com/embed/33ByxdrAorI" }
    ],
    infografia: "/2024/08/HELICOBACTER-PILORY.png",
    meta: {
      title: "Helicobacter pylori - Salud que inspira",
      description: "Videos y testimonios sobre helicobacter pylori y el Glutatión."
    }
  }
  ,{
    slug: "hemorroides",
    nombre: "Hemorroides",
    descripcion: "Información y testimonios sobre hemorroides.",
    imagenes: [
      { thumbnail: "/2024/07/134.png", videoUrl: "https://www.youtube.com/embed/nbex295o-Co" },
      { thumbnail: "/2024/07/135.png", videoUrl: "https://www.youtube.com/embed/y6HeetBLN4A" }
    ],
    infografia: "/2024/08/HEMORROIDES.png",
    meta: {
      title: "Hemorroides - Salud que inspira",
      description: "Videos y testimonios sobre hemorroides y el Glutatión."
    }
  }
  ,{
    slug: "herpes",
    nombre: "Herpes",
    descripcion: "Información y testimonios sobre herpes.",
    imagenes: [
      { thumbnail: "/2024/07/67.png", videoUrl: "https://www.youtube.com/embed/-8n7h2gXV-s" },
      { thumbnail: "/2024/09/71.png", videoUrl: "https://www.youtube.com/embed/_Liyt7egeYc" },
      { thumbnail: "/2024/09/72.png", videoUrl: "https://www.youtube.com/embed/Oo54NzNYfeU" }
    ],
    infografia: "/2024/08/HERPES.png",
    meta: {
      title: "Herpes - Salud que inspira",
      description: "Videos y testimonios sobre herpes y el Glutatión."
    }
  }
  ,{
    slug: "higado-graso",
    nombre: "Hígado graso",
    descripcion: "Información y testimonios sobre hígado graso.",
    imagenes: [
      { thumbnail: "/2024/07/175.png", videoUrl: "https://www.youtube.com/embed/oUK5o25nzuE" },
      { thumbnail: "/2024/07/176.png", videoUrl: "https://www.youtube.com/embed/HNI--Fgh1m0" },
      { thumbnail: "/2024/07/177.png", videoUrl: "https://www.youtube.com/embed/5RE8HgWDDuA" }
    ],
    infografia: "/2024/08/HIGADO-GRASO.png",
    meta: {
      title: "Hígado graso - Salud que inspira",
      description: "Videos y testimonios sobre hígado graso y el Glutatión."
    }
  }
  ,{
    slug: "hipertension",
    nombre: "Hipertensión",
    descripcion: "Información y testimonios sobre hipertensión.",
    imagenes: [
      { thumbnail: "/2024/07/128.png", videoUrl: "https://www.youtube.com/embed/tx3WNKmgg4g" },
      { thumbnail: "/2024/08/Amarillo-Profesional-Gradiente-Desarrollo-de-App-Publicacion-de-Instagram-4.png", videoUrl: "https://www.youtube.com/embed/sjs-nAVbC6o" }
    ],
    infografia: "/2024/08/HIPERTENSION.png",
    meta: {
      title: "Hipertensión - Salud que inspira",
      description: "Videos y testimonios sobre hipertensión y el Glutatión."
    }
  }
  ,{
    slug: "la-vista",
    nombre: "Problemas visuales",
    descripcion: "Información y testimonios sobre problemas visuales.",
    imagenes: [
      { thumbnail: "/2024/07/130.png", videoUrl: "https://www.youtube.com/embed/fXjWXea2PMs" },
      { thumbnail: "/2024/07/131.png", videoUrl: "https://www.youtube.com/embed/UkkLDnv6rps" },
      { thumbnail: "/2024/07/132.png", videoUrl: "https://www.youtube.com/embed/MKbCcxJNoLE" }
    ],
    infografia: "/2024/08/PROBLEMAS-CON-LA-VISTA.png",
    meta: {
      title: "Problemas visuales - Salud que inspira",
      description: "Videos y testimonios sobre problemas visuales y el Glutatión."
    }
  }
  ,{
    slug: "circulacion",
    nombre: "Mala circulación",
    descripcion: "Información y testimonios sobre mala circulación.",
    imagenes: [
      { thumbnail: "/2024/07/73.png", videoUrl: "https://www.youtube.com/embed/2YtDPoiIM-g" },
      { thumbnail: "/2024/09/Amarillo-Profesional-Gradiente-Desarrollo-de-App-Publicacion-de-Instagram.png", videoUrl: "https://www.youtube.com/embed/IUniBOQylr8" }
    ],
    infografia: "/2024/08/CIRCULACION.png",
    meta: {
      title: "Mala circulación - Salud que inspira",
      description: "Videos y testimonios sobre mala circulación y el Glutatión."
    }
  }
  ,{
    slug: "malestares-generales",
    nombre: "Malestares generales",
    descripcion: "Información y testimonios sobre malestares generales.",
    imagenes: [
      { thumbnail: "/2024/07/110.png", videoUrl: "https://www.youtube.com/embed/Aq-jtl9UNTc" },
      { thumbnail: "/2024/07/111.png", videoUrl: "https://www.youtube.com/embed/kZz2-t_0jMg" },
      { thumbnail: "/2024/07/112.png", videoUrl: "https://www.youtube.com/embed/LM6RETeaxjQ" },
      { thumbnail: "/2024/07/113.png", videoUrl: "https://www.youtube.com/embed/tx3WNKmgg4g" },
      { thumbnail: "/2024/07/114.png", videoUrl: "https://www.youtube.com/embed/JJ8d_Dj97I0" },
      { thumbnail: "/2024/09/Amarillo-Profesional-Gradiente-Desarrollo-de-App-Publicacion-de-Instagram-1.png", videoUrl: "https://www.youtube.com/embed/MeyHN5ZFh6Y" }
    ],
    infografia: "/2024/08/ENVEJECIMIENTO-SALUDABLE.png",
    meta: {
      title: "Malestares generales - Salud que inspira",
      description: "Videos y testimonios sobre malestares generales y el Glutatión."
    }
  }
  ,{
    slug: "menopausia",
    nombre: "Menopausia",
    descripcion: "Información y testimonios sobre menopausia.",
    imagenes: [
      { thumbnail: "/2024/07/155.png", videoUrl: "https://www.youtube.com/embed/-iZ-RX6QPYQ" },
      { thumbnail: "/2024/07/meeeeeeeeeeeeeeno.png", videoUrl: "https://www.youtube.com/embed/gs6Zll69k-g" },
      { thumbnail: "/2024/07/157.png", videoUrl: "https://www.youtube.com/embed/EVEN7r1NwZ0" },
      { thumbnail: "/2024/07/158.png", videoUrl: "https://www.youtube.com/embed/q1OxsBsbJLg" }
    ],
    infografia: "/2024/08/MENOPAUSIA.png",
    meta: {
      title: "Menopausia - Salud que inspira",
      description: "Videos y testimonios sobre menopausia y el Glutatión."
    }
  }
  ,{
    slug: "paralisis-facial",
    nombre: "Parálisis facial",
    descripcion: "Información y testimonios sobre parálisis facial.",
    imagenes: [
      { thumbnail: "/2024/07/141.png", videoUrl: "https://www.youtube.com/embed/z-hjsAQbL9Y" },
      { thumbnail: "/2024/09/Amarillo-Profesional-Gradiente-Desarrollo-de-App-Publicacion-de-Instagram-6-1.png", videoUrl: "https://www.youtube.com/embed/RPjl_T3OP_U" }
    ],
    infografia: "/2024/08/PARALISIS-FACIAL.png",
    meta: {
      title: "Parálisis facial - Salud que inspira",
      description: "Videos y testimonios sobre parálisis facial y el Glutatión."
    }
  }
  ,{
    slug: "parkinson",
    nombre: "Parkinson",
    descripcion: "Información y testimonios sobre parkinson.",
    imagenes: [
      { thumbnail: "/2024/07/parkinson1.png", videoUrl: "https://www.youtube.com/embed/n5kx_xj15sQ" },
      { thumbnail: "/2024/07/53.png", videoUrl: "https://www.youtube.com/embed/OWi6F7lY9hY" },
      { thumbnail: "/2024/09/2222.png", videoUrl: "https://www.youtube.com/embed/_Liyt7egeYc" },
      { thumbnail: "/2024/09/333333.png", videoUrl: "https://www.youtube.com/embed/3oFwVZn2j-8" },
      { thumbnail: "/2024/09/44444.png", videoUrl: "https://www.youtube.com/embed/rTyl1MDx9Qg" }
    ],
    infografia: "/2024/08/PARKINSON.png",
    meta: {
      title: "Parkinson - Salud que inspira",
      description: "Videos y testimonios sobre parkinson y el Glutatión."
    }
  }
  ,{
    slug: "peritonitis",
    nombre: "Peritonitis",
    descripcion: "Información y testimonios sobre peritonitis.",
    imagenes: [
      { thumbnail: "/2024/07/107.png", videoUrl: "https://www.youtube.com/embed/-qckD5gFqYs" },
      { thumbnail: "/2024/07/108.png", videoUrl: "https://www.youtube.com/embed/ZWRBzz6aIDM" }
    ],
    infografia: "/2024/08/PERITONITIS.png",
    meta: {
      title: "Peritonitis - Salud que inspira",
      description: "Videos y testimonios sobre peritonitis y el Glutatión."
    }
  }
  ,{
    slug: "problemas-en-la-piel",
    nombre: "Problemas en la piel",
    descripcion: "Información y testimonios sobre problemas en la piel.",
    imagenes: [
      { thumbnail: "/2024/07/151.png", videoUrl: "https://www.youtube.com/embed/iL0cWfaYtS4" },
      { thumbnail: "/2024/09/182.png", videoUrl: "https://www.youtube.com/embed/hnjXXfowTxc" },
      { thumbnail: "/2024/09/183.png", videoUrl: "https://www.youtube.com/embed/hPW2uwKgcIk" },
      { thumbnail: "/2024/09/184.png", videoUrl: "https://www.youtube.com/embed/C5Pn9M46Kq4" },
      { thumbnail: "/2024/09/185.png", videoUrl: "https://www.youtube.com/embed/w6eqF1mSpII" }
    ],
    infografia: "/2024/08/PROBLEMAS-EN-LA-PIEL.png",
    meta: {
      title: "Problemas en la piel - Salud que inspira",
      description: "Videos y testimonios sobre problemas en la piel y el Glutatión."
    }
  }
  ,{
    slug: "problemas-renales",
    nombre: "Problemas renales",
    descripcion: "Información y testimonios sobre problemas renales.",
    imagenes: [
      { thumbnail: "/2024/07/197.png", videoUrl: "https://www.youtube.com/embed/y6ypiIcqcYE" },
      { thumbnail: "/2024/07/198.png", videoUrl: "https://www.youtube.com/embed/3HH5VwsQq_E" },
      { thumbnail: "/2024/07/199.png", videoUrl: "https://www.youtube.com/embed/J3XvefhSEAc" },
      { thumbnail: "/2024/07/200.png", videoUrl: "https://www.youtube.com/embed/IMPvpsAhK1E" },
      { thumbnail: "/2024/07/201.png", videoUrl: "https://www.youtube.com/embed/6MY-U95CW78" }
    ],
    infografia: "/2024/08/PROBLEMAS-RENALES-1.png",
    meta: {
      title: "Problemas renales - Salud que inspira",
      description: "Videos y testimonios sobre problemas renales y el Glutatión."
    }
  }
  ,{
    slug: "prostata",
    nombre: "Próstata",
    descripcion: "Información y testimonios sobre próstata.",
    imagenes: [
      { thumbnail: "/2024/08/Amarillo-Profesional-Gradiente-Desarrollo-de-App-Publicacion-de-Instagram.png", videoUrl: "https://www.youtube.com/embed/z6APz4C6SA4" },
      { thumbnail: "/2024/08/Amarillo-Profesional-Gradiente-Desarrollo-de-App-Publicacion-de-Instagram-1-2.png", videoUrl: "https://www.youtube.com/embed/jHho9ZSIrrM" },
      { thumbnail: "/2024/07/166.png", videoUrl: "https://www.youtube.com/embed/VCXwNJJrQOY" },
      { thumbnail: "/2024/07/167.png", videoUrl: "https://www.youtube.com/embed/aoK5m8EdJeY" }
    ],
    infografia: "/2024/08/PROSTATA.png",
    meta: {
      title: "Próstata - Salud que inspira",
      description: "Videos y testimonios sobre próstata y el Glutatión."
    }
  }
  ,{
    slug: "pulmones",
    nombre: "Pulmones",
    descripcion: "Información y testimonios sobre pulmones.",
    imagenes: [
      { thumbnail: "/2024/07/95.png", videoUrl: "https://www.youtube.com/embed/6MY-U95CW78" },
      { thumbnail: "/2024/07/96.png", videoUrl: "https://www.youtube.com/embed/ter1Pzwxd-U" },
      { thumbnail: "/2024/07/97.png", videoUrl: "https://www.youtube.com/embed/5IoO1yJYzMg" },
      { thumbnail: "/2024/07/98.png", videoUrl: "https://www.youtube.com/embed/2YtDPoiIM-g" }
    ],
    infografia: "/2024/08/PROBLEMAS-RESPIRATORIOS.png",
    meta: {
      title: "Pulmones - Salud que inspira",
      description: "Videos y testimonios sobre pulmones y el Glutatión."
    }
  }
  ,{
    slug: "quistes-y-miomas",
    nombre: "Quistes y miomas",
    descripcion: "Información y testimonios sobre quistes y miomas.",
    imagenes: [
      { thumbnail: "/2024/08/Amarillo-Profesional-Gradiente-Desarrollo-de-App-Publicacion-de-Instagram-2-2.png", videoUrl: "https://www.youtube.com/embed/M3R2uLD94I4" },
      { thumbnail: "/2024/07/56.png", videoUrl: "https://www.youtube.com/embed/ZzRHRW8BePY" },
      { thumbnail: "/2024/07/57.png", videoUrl: "https://www.youtube.com/embed/ouYxJzW77gw" },
      { thumbnail: "/2024/09/Amarillo-Profesional-Gradiente-Desarrollo-de-App-Publicacion-de-Instagram-3.png", videoUrl: "https://www.youtube.com/embed/Ll-sn-IxwR0" },
      { thumbnail: "/2024/07/59.png", videoUrl: "https://www.youtube.com/embed/2YtDPoiIM-g" },
      { thumbnail: "/2024/09/Amarillo-Profesional-Gradiente-Desarrollo-de-App-Publicacion-de-Instagram-4.png", videoUrl: "https://www.youtube.com/embed/hou5Z5hrCWI" },
      { thumbnail: "/2024/08/Amarillo-Profesional-Gradiente-Desarrollo-de-App-Publicacion-de-Instagram-2.png", videoUrl: "https://www.youtube.com/embed/PEJWE89lF10" }
    ],
    infografia: "/2024/08/QUISTES-EN-OVARIOS.png",
    meta: {
      title: "Quistes y miomas - Salud que inspira",
      description: "Videos y testimonios sobre quistes y miomas y el Glutatión."
    }
  }
  ,{
    slug: "sensibilidad-quimica-multiple",
    nombre: "Sensibilidad química múltiple",
    descripcion: "Información y testimonios sobre sensibilidad química múltiple.",
    imagenes: [
      { thumbnail: "/2024/07/sensibilidad-quimica.png", videoUrl: "https://www.youtube.com/embed/gsaa8kbhiRE" }
    ],
    infografia: "/2024/08/SENSIBILIDAD-QUIMICA-MULTIPLE.png",
    meta: {
      title: "Sensibilidad química múltiple - Salud que inspira",
      description: "Videos y testimonios sobre sensibilidad química múltiple y el Glutatión."
    }
  }
  ,{
    slug: "tendinitis",
    nombre: "Tendinitis",
    descripcion: "Información y testimonios sobre tendinitis.",
    imagenes: [
      { thumbnail: "/2024/07/tendinitis.png", videoUrl: "https://www.youtube.com/embed/3t5KhBnzbBo" },
      { thumbnail: "/2024/09/tendinitis.png", videoUrl: "https://www.youtube.com/embed/CtCgjerUVAo" }
    ],
    infografia: "/2024/08/TENDINITIS.png",
    meta: {
      title: "Tendinitis - Salud que inspira",
      description: "Videos y testimonios sobre tendinitis y el Glutatión."
    }
  }
  ,{
    slug: "tiroides",
    nombre: "Problemas en tiroides",
    descripcion: "Información y testimonios sobre problemas en tiroides.",
    imagenes: [
      { thumbnail: "/2024/07/203.png", videoUrl: "https://www.youtube.com/embed/6P_BgqYVJaU" },
      { thumbnail: "/2024/07/204.png", videoUrl: "https://www.youtube.com/embed/Cnou4DOm4GY" },
      { thumbnail: "/2024/07/205.png", videoUrl: "https://www.youtube.com/embed/pRiWq1lW1Ek" },
      { thumbnail: "/2024/07/206.png", videoUrl: "https://www.youtube.com/embed/rMLqrrTQPk0" }
    ],
    infografia: "/2024/08/TIROIDES.png",
    meta: {
      title: "Problemas en tiroides - Salud que inspira",
      description: "Videos y testimonios sobre problemas en tiroides y el Glutatión."
    }
  }
  ,{
    slug: "tumores",
    nombre: "Tumores",
    descripcion: "Información y testimonios sobre tumores.",
    imagenes: [
      { thumbnail: "/2024/07/179.png", videoUrl: "https://www.youtube.com/embed/jDJCgWgGdGc" },
      { thumbnail: "/2024/07/180.png", videoUrl: "https://www.youtube.com/embed/OfTvTe5frJU" },
      { thumbnail: "/2024/07/181.png", videoUrl: "https://www.youtube.com/embed/IaHF-LSEON4" },
      { thumbnail: "/2024/07/182.png", videoUrl: "https://www.youtube.com/embed/az34yFStQAk" }
    ],
    infografia: "/2024/08/NODULOS-O-TUMORES.png",
    meta: {
      title: "Tumores - Salud que inspira",
      description: "Videos y testimonios sobre tumores y el Glutatión."
    }
  }
  ,{
    slug: "ulceras",
    nombre: "Úlceras",
    descripcion: "Información y testimonios sobre úlceras.",
    imagenes: [
      { thumbnail: "/2024/07/83.png", videoUrl: "https://www.youtube.com/embed/ZzRHRW8BePY" },
      { thumbnail: "/2024/07/84.png", videoUrl: "https://www.youtube.com/embed/fstLuMK22gE" }
    ],
    infografia: "/2024/08/ULCERAS.png",
    meta: {
      title: "Úlceras - Salud que inspira",
      description: "Videos y testimonios sobre úlceras y el Glutatión."
    }
  }
  ,{
    slug: "virus",
    nombre: "Virus",
    descripcion: "Información y testimonios sobre virus.",
    imagenes: [
      { thumbnail: "/2024/07/253.png", videoUrl: "https://www.youtube.com/embed/Oo54NzNYfeU" },
      { thumbnail: "/2024/07/254.png", videoUrl: "https://www.youtube.com/embed/Fb8Fzs8vdhE" },
      { thumbnail: "/2024/07/255.png", videoUrl: "https://www.youtube.com/embed/KPfg6fLcV84" },
      { thumbnail: "/2024/07/256.png", videoUrl: "https://www.youtube.com/embed/7iWxlkvy7PU" },
      { thumbnail: "/2024/07/257.png", videoUrl: "https://www.youtube.com/embed/pkn75HlLfu8" },
      { thumbnail: "/2024/07/258.png", videoUrl: "https://www.youtube.com/embed/ZzRHRW8BePY" }
    ],
    infografia: "/2024/08/VPH.png",
    meta: {
      title: "Virus - Salud que inspira",
      description: "Videos y testimonios sobre virus y el Glutatión."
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

export const condicionesCompletas: Condicion[] = condicionesData;
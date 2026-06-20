import React from "react";
import SearchBar from "@/components/SearchBar";
import GalleryGrid from "@/components/GalleryGrid";
import CondicionCard from "@/components/CondicionCard";
import { condicionesCompletas } from "@/data/condiciones";

export default function Home() {
  // Testimonios generales de doctores
  const opinionesDoctores = [
    {
      thumbnail: "https://saludqueinspira.com/wp-content/uploads/2024/08/19.png",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
      thumbnail: "https://saludqueinspira.com/wp-content/uploads/2024/08/20.png",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
      thumbnail: "https://saludqueinspira.com/wp-content/uploads/2024/06/21.png",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
      thumbnail: "https://saludqueinspira.com/wp-content/uploads/2024/08/Amarillo-Profesional-Gradiente-Desarrollo-de-App-Publicacion-de-Instagram-3.png",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    }
  ];

  // Todo sobre la cisteína
  const todoSobreCisteina = [
    {
      thumbnail: "https://saludqueinspira.com/wp-content/uploads/2024/08/37.png",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
      thumbnail: "https://saludqueinspira.com/wp-content/uploads/2024/08/27.png",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
      thumbnail: "https://saludqueinspira.com/wp-content/uploads/2024/08/31.png",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    }
  ];

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="relative bg-radial from-emerald-950/20 via-zinc-950 to-zinc-950 py-20 border-b border-zinc-900">
        <div className="max-w-4xl mx-auto text-center px-4 space-y-6">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Descubre el Poder de la <span className="text-emerald-400">Cisteína</span> y el <span className="text-emerald-400">Glutatión</span>
          </h1>
          <p className="text-zinc-400 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
            Biblioteca de testimonios, evidencias científicas y explicaciones médicas sobre el papel del glutatión en más de 40 condiciones de salud.
          </p>
          <div className="pt-4">
            <SearchBar />
          </div>
        </div>
      </section>

      {/* Galería Opinión de los Doctores */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="border-l-4 border-emerald-500 pl-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">La opinión de los doctores sobre la Cisteína</h2>
          <p className="text-zinc-400 text-sm mt-1">Videos explicativos y aval médico sobre la importancia del Glutatión celular.</p>
        </div>
        <GalleryGrid items={opinionesDoctores} />
      </section>

      {/* Galería Todo sobre la Cisteína */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="border-l-4 border-emerald-500 pl-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">La Cisteína: Todo lo que debes saber</h2>
          <p className="text-zinc-400 text-sm mt-1">Guías esenciales sobre donadores de cisteína y su impacto biológico.</p>
        </div>
        <GalleryGrid items={todoSobreCisteina} />
      </section>

      {/* Grid de Todas las Condiciones */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="border-l-4 border-emerald-500 pl-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Condiciones de Salud</h2>
          <p className="text-zinc-400 text-sm mt-1">Selecciona una condición para ver testimonios específicos de recuperación y bienestar.</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {condicionesCompletas.map((cond) => (
            <CondicionCard
              key={cond.slug}
              slug={cond.slug}
              nombre={cond.nombre}
              descripcion={cond.descripcion}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

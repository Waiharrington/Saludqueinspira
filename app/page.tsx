import React from "react";
import Image from "next/image";
import SearchBar from "@/components/SearchBar";
import VideoCarousel from "@/components/VideoCarousel";
import { condicionesCompletas, ItemMultimedia } from "@/data/condiciones";

const opinionesDoctores: ItemMultimedia[] = [
  { thumbnail: "/2024/08/19.png", videoUrl: "https://www.youtube.com/embed/U1jJIAiPl-8" },
  { thumbnail: "/2024/08/20.png", videoUrl: "https://www.youtube.com/embed/Z-IFfGp5VfU" },
  { thumbnail: "/2024/06/21.png", videoUrl: "https://www.youtube.com/embed/XpqHDUVM2bM" },
  { thumbnail: "/2024/08/Amarillo-Profesional-Gradiente-Desarrollo-de-App-Publicacion-de-Instagram-3.png", videoUrl: "https://www.youtube.com/embed/UBg6lY7aWPo" },
  { thumbnail: "/2024/08/23.png", videoUrl: "https://www.youtube.com/embed/tPADgdHlwcQ" },
  { thumbnail: "/2024/08/25.png", videoUrl: "https://www.youtube.com/embed/uPs_UMiegxE" },
  { thumbnail: "/2024/08/26.png", videoUrl: "https://www.youtube.com/embed/Pi6WUL3MPeY" },
  { thumbnail: "/2024/08/28.png", videoUrl: "https://www.youtube.com/embed/52B8IwGxoaw" },
  { thumbnail: "/2024/06/31.png", videoUrl: "https://www.youtube.com/embed/0Wyb-vcmkjI" },
  { thumbnail: "/2024/08/30.png", videoUrl: "https://www.youtube.com/embed/X7iBF0Ko6_o" },
  { thumbnail: "/2024/08/32.png", videoUrl: "https://www.youtube.com/embed/mzWHhsGB8a4" },
  { thumbnail: "/2024/08/33.png", videoUrl: "https://www.youtube.com/embed/It3_O3ZjCno" },
  { thumbnail: "/2024/08/34.png", videoUrl: "https://www.youtube.com/embed/7S9Wfi5bkeA" },
];

const todoSobreCisteina: ItemMultimedia[] = [
  { thumbnail: "/2024/08/37.png", videoUrl: "https://www.youtube.com/embed/EK1KTgVgV10" },
  { thumbnail: "/2024/08/27.png", videoUrl: "https://www.youtube.com/embed/gcoYcaCSvgY" },
  { thumbnail: "/2024/08/31.png", videoUrl: "https://www.youtube.com/embed/1VVkdtGUdgo" },
  { thumbnail: "/2024/08/35.png", videoUrl: "https://www.youtube.com/embed/D6Bz4gji0X4" },
  { thumbnail: "/2024/06/36.png", videoUrl: "https://www.youtube.com/embed/aOxNjYQ2Osk" },
  { thumbnail: "/2024/08/38.png", videoUrl: "https://www.youtube.com/embed/qQkeq9IsZY8" },
];

export default function Home() {
  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="relative h-[500px] overflow-hidden">
        <Image
          src="/2024/07/1.png"
          alt="Historias que te inspirarán"
          fill
          className="object-cover"
          unoptimized={true}
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#3AA6B9]/70 via-[#3AA6B9]/50 to-[#0F172A]/80" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight drop-shadow-lg">
            Historias que te{" "}
            <span className="text-white underline decoration-4 underline-offset-8">inspirarán</span>
          </h1>
          <div className="mt-8 w-full max-w-xl">
            <SearchBar />
          </div>
        </div>
      </section>

      {/* Carrusel 1: Opinión de los Doctores */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">
            La opinión de los doctores{" "}
            <span className="text-[#3AA6B9]">sobre la Cisteína</span>
          </h2>
          <p className="text-[#454F5E] text-sm">
            Haz clic en el video que te interese
          </p>
        </div>
        <VideoCarousel items={opinionesDoctores} />
      </section>

      {/* Carrusel 2: Todo sobre la Cisteína */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">
            La Cisteína:{" "}
            <span className="text-[#3AA6B9]">Todo lo que debes saber</span>
          </h2>
          <p className="text-[#454F5E] text-sm">
            Haz clic en el video que te interese
          </p>
        </div>
        <VideoCarousel items={todoSobreCisteina} />
      </section>

      {/* Grid de Todas las Condiciones */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#3AA6B9]">
            Haz clic en la patología que te interese
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          <a
            href="/"
            className="px-4 py-2 bg-[#3AA6B9] text-white rounded-full text-sm font-semibold transition-all hover:bg-[#2997AA]"
          >
            Inicio
          </a>
          {condicionesCompletas.map((cond) => (
            <a
              key={cond.slug}
              href={`/condicion/${cond.slug}`}
              className="px-4 py-2 bg-white border border-gray-200 text-[#0F172A] rounded-full text-sm font-semibold hover:border-[#3AA6B9] hover:text-[#3AA6B9] transition-all"
            >
              {cond.nombre}
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}

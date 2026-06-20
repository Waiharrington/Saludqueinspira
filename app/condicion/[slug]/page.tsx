import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import GalleryGrid from "@/components/GalleryGrid";
import { condicionesCompletas, todasLasCondicionesKeys } from "@/data/condiciones";

interface PageProps {
  params: Promise<{ slug: string }> | { slug: string };
}

export async function generateStaticParams() {
  return todasLasCondicionesKeys.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const resolvedParams = await params;
  const cond = condicionesCompletas.find((c) => c.slug === resolvedParams.slug);
  if (!cond) return {};
  return {
    title: cond.meta.title,
    description: cond.meta.description,
  };
}

export default async function CondicionPage({ params }: PageProps) {
  const resolvedParams = await params;
  const cond = condicionesCompletas.find((c) => c.slug === resolvedParams.slug);

  if (!cond) {
    notFound();
  }

  return (
    <div className="min-h-screen pb-20">
      {/* Cabecera */}
      <div className="bg-white border-b border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-[#454F5E] hover:text-[#3AA6B9] transition-colors mb-6"
          >
            <ArrowLeft size={16} />
            Volver al inicio
          </Link>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center">
            <span className="text-[#0F172A]">{cond.nombre.split(" ")[0]}</span>{" "}
            <span className="text-[#3AA6B9]">{cond.nombre.split(" ").slice(1).join(" ")}</span>
          </h1>
        </div>
      </div>

      {/* Contenido principal: Videos + Infografía */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Galería de Videos */}
          <div>
            <GalleryGrid items={cond.imagenes} />
          </div>

          {/* Infografía */}
          {cond.infografia && (
            <div className="flex justify-center lg:justify-end">
              <div className="relative w-full max-w-md">
                <Image
                  src={cond.infografia}
                  alt={`Infografía: Cómo ayuda el Glutatión en ${cond.nombre}`}
                  width={500}
                  height={700}
                  className="rounded-2xl shadow-lg border border-gray-200"
                  unoptimized={true}
                />
              </div>
            </div>
          )}
        </div>

        {/* Info boxes: Qué es Cisteína y Qué es Glutatión */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          <div className="bg-[#3AA6B9] text-white p-6 rounded-2xl">
            <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
              <span className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-sm">🔬</span>
              ¿Qué es Cisteína?
            </h3>
            <p className="text-sm text-white/90 leading-relaxed">
              Es un aminoácido esencial que desempeña un papel crucial en la producción de proteínas y la desintoxicación del cuerpo.
            </p>
          </div>
          <div className="bg-[#2997AA] text-white p-6 rounded-2xl">
            <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
              <span className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-sm">🛡️</span>
              ¿Qué es el Glutatión?
            </h3>
            <p className="text-sm text-white/90 leading-relaxed">
              Es el principal antioxidante interno de nuestro cuerpo, protege de las enfermedades metabólicas y del deterioro cognitivo.
            </p>
          </div>
        </div>

        {/* Navegación de patologías */}
        <div className="mt-14 text-center space-y-6">
          <h3 className="text-xl font-bold text-[#3AA6B9]">
            Haz clic en la patología que te interese
          </h3>
          <div className="flex flex-wrap justify-center gap-2">
            <Link
              href="/"
              className="px-3 py-1.5 bg-[#3AA6B9] text-white rounded-full text-xs font-semibold"
            >
              Inicio
            </Link>
            {condicionesCompletas.map((c) => (
              <Link
                key={c.slug}
                href={`/condicion/${c.slug}`}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  c.slug === cond.slug
                    ? "bg-[#0F172A] text-white"
                    : "bg-white border border-gray-200 text-[#0F172A] hover:border-[#3AA6B9] hover:text-[#3AA6B9]"
                }`}
              >
                {c.nombre}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

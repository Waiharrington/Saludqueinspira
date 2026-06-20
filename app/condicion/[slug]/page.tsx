import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Activity } from "lucide-react";
import GalleryGrid from "@/components/GalleryGrid";
import { condicionesCompletas, todasLasCondicionesKeys } from "@/data/condiciones";

interface PageProps {
  params: Promise<{ slug: string }> | { slug: string };
}

// Generar rutas de forma estática en tiempo de compilación (SSG)
export async function generateStaticParams() {
  return todasLasCondicionesKeys.map((slug) => ({
    slug,
  }));
}

// SEO dinámico por página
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

  // Obtener 4 condiciones relacionadas para recomendar
  const relacionadas = condicionesCompletas
    .filter((c) => c.slug !== cond.slug)
    .slice(0, 4);

  return (
    <div className="min-h-screen pb-20">
      {/* Cabecera / Breadcrumb */}
      <div className="bg-zinc-900 border-b border-zinc-800 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-emerald-400 transition-colors mb-4"
          >
            <ArrowLeft size={16} />
            Volver al inicio
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-emerald-500/10 text-emerald-400 rounded-2xl flex items-center justify-center">
              <Activity size={24} />
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {cond.nombre}
            </h1>
          </div>
          <p className="text-zinc-400 text-base max-w-3xl mt-3 leading-relaxed">
            {cond.descripcion}
          </p>
        </div>
      </div>

      {/* Contenido / Galería de Videos */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-12">
        <div className="space-y-6">
          <div className="border-l-4 border-emerald-500 pl-4">
            <h2 className="text-2xl font-bold text-white">Videos de Testimonios y Explicación Médica</h2>
            <p className="text-zinc-400 text-sm mt-1">Haz clic en cualquier video para ver el caso clínico de recuperación.</p>
          </div>

          <GalleryGrid items={cond.imagenes} />
        </div>

        {/* Recomendaciones */}
        <div className="pt-12 border-t border-zinc-900 space-y-6">
          <h3 className="text-xl font-bold text-white">Otras Condiciones de Salud</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {relacionadas.map((item) => (
              <Link
                key={item.slug}
                href={`/condicion/${item.slug}`}
                className="p-4 bg-zinc-900 border border-zinc-800 rounded-xl hover:border-emerald-500/30 text-zinc-300 hover:text-emerald-400 transition-all font-medium text-sm text-center"
              >
                {item.nombre}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

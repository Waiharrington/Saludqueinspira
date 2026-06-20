import Link from "next/link";
import { Activity } from "lucide-react";

export interface CondicionCardProps {
  slug: string;
  nombre: string;
  descripcion: string;
}

export default function CondicionCard({ slug, nombre, descripcion }: CondicionCardProps) {
  return (
    <Link
      href={`/condicion/${slug}`}
      className="group flex flex-col p-5 bg-zinc-900 border border-zinc-800 rounded-2xl hover:border-emerald-500/50 shadow-md hover:shadow-emerald-950/20 transition-all duration-300 hover:-translate-y-1"
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 bg-emerald-500/10 text-emerald-400 rounded-xl flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition-all">
          <Activity size={20} />
        </div>
        <h3 className="font-semibold text-lg text-white group-hover:text-emerald-400 transition-colors">
          {nombre}
        </h3>
      </div>
      <p className="text-zinc-400 text-sm leading-relaxed flex-grow">
        {descripcion}
      </p>
      <div className="mt-4 text-emerald-400 text-xs font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
        Ver Testimonios &rarr;
      </div>
    </Link>
  );
}

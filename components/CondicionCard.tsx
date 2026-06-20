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
      className="group flex flex-col p-5 bg-white border border-gray-200 rounded-2xl hover:border-[#3AA6B9] shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 bg-[#3AA6B9]/10 text-[#3AA6B9] rounded-xl flex items-center justify-center group-hover:bg-[#3AA6B9] group-hover:text-white transition-all">
          <Activity size={20} />
        </div>
        <h3 className="font-semibold text-lg text-[#0F172A] group-hover:text-[#3AA6B9] transition-colors">
          {nombre}
        </h3>
      </div>
      <p className="text-[#454F5E] text-sm leading-relaxed flex-grow">
        {descripcion}
      </p>
      <div className="mt-4 text-[#3AA6B9] text-xs font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
        Ver Testimonios &rarr;
      </div>
    </Link>
  );
}

import Link from "next/link";
import { condicionesCompletas } from "@/data/condiciones";

export default function Footer() {
  return (
    <footer className="w-full bg-zinc-950 border-t border-zinc-800 text-zinc-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <h3 className="text-white font-bold text-lg mb-3">Salud que inspira</h3>
            <p className="text-sm text-zinc-500 leading-relaxed max-w-sm">
              Una biblioteca interactiva con información, opiniones médicas y testimonios reales sobre el impacto de la Cisteína y el Glutatión en más de 40 condiciones de salud.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold text-sm mb-3">Condiciones Populares</h4>
            <ul className="space-y-2 text-sm">
              {condicionesCompletas.slice(0, 5).map((cond) => (
                <li key={cond.slug}>
                  <Link href={`/condicion/${cond.slug}`} className="hover:text-emerald-400 transition-colors">
                    {cond.nombre}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold text-sm mb-3">Legal y Contacto</h4>
            <ul className="space-y-2 text-sm text-zinc-500">
              <li>
                <a href="#" className="hover:text-zinc-300">Descargo de Responsabilidad Médica</a>
              </li>
              <li>
                <a href="#" className="hover:text-zinc-300">Política de Privacidad</a>
              </li>
              <li>
                <span className="block text-xs mt-4">&copy; {new Date().getFullYear()} Salud que inspira.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

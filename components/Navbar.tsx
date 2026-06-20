import Link from "next/link";
import { Activity } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-white font-bold text-xl hover:opacity-90">
          <Activity className="text-emerald-500" size={26} />
          <span>
            Salud <span className="text-emerald-400">que inspira</span>
          </span>
        </Link>
        <nav className="flex items-center gap-6">
          <Link href="/" className="text-sm font-medium text-zinc-300 hover:text-white transition-colors">
            Inicio
          </Link>
          <a
            href="https://wa.me/your-number"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-full transition-all hover:scale-105"
          >
            Contacto WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}

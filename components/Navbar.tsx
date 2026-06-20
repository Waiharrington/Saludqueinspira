import Link from "next/link";
import { Activity, Menu } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl hover:opacity-90">
          <Activity className="text-[#3AA6B9]" size={26} />
          <span className="text-[#0F172A]">
            Salud <span className="text-[#3AA6B9]">que inspira</span>
          </span>
        </Link>
        <nav className="flex items-center gap-6">
          <Link href="/" className="text-sm font-medium text-[#454F5E] hover:text-[#3AA6B9] transition-colors">
            Inicio
          </Link>
          <a
            href="https://wa.me/your-number"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium bg-[#3AA6B9] hover:bg-[#2997AA] text-white px-4 py-2 rounded-full transition-all hover:scale-105"
          >
            Contacto WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}

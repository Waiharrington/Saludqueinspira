"use client";

import React, { useState } from "react";
import { Search } from "lucide-react";
import Link from "next/link";
import { condicionesCompletas } from "@/data/condiciones";

export default function SearchBar() {
  const [query, setQuery] = useState("");

  const filtered = query.trim() === "" 
    ? [] 
    : condicionesCompletas.filter(cond => 
        cond.nombre.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 8);

  return (
    <div className="relative w-full max-w-xl mx-auto">
      <div className="relative flex items-center bg-zinc-900 border border-zinc-800 rounded-full focus-within:border-emerald-500/50 shadow-lg px-4 py-2 transition-all">
        <Search className="text-zinc-400 mr-2" size={20} />
        <input
          type="text"
          placeholder="Busca una condición de salud (ej. Diabetes, Hipertensión...)"
          className="w-full bg-transparent border-0 outline-none text-white text-base placeholder-zinc-500"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {filtered.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl z-40 max-h-80 overflow-y-auto">
          {filtered.map((cond) => (
            <Link
              key={cond.slug}
              href={`/condicion/${cond.slug}`}
              className="block px-5 py-3 hover:bg-zinc-800 text-zinc-200 hover:text-emerald-400 transition-colors border-b border-zinc-800/50 last:border-0"
              onClick={() => setQuery("")}
            >
              <span className="font-medium">{cond.nombre}</span>
              <p className="text-xs text-zinc-400 mt-0.5 truncate">{cond.descripcion}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

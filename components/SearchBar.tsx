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
      <div className="relative flex items-center bg-white border border-gray-200 rounded-full focus-within:border-[#3AA6B9] shadow-sm px-4 py-2 transition-all">
        <Search className="text-gray-400 mr-2" size={20} />
        <input
          type="text"
          placeholder="Busca una condición de salud (ej. Diabetes, Hipertensión...)"
          className="w-full bg-transparent border-0 outline-none text-[#0F172A] text-base placeholder-gray-400"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {filtered.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-2xl z-40 max-h-80 overflow-y-auto">
          {filtered.map((cond) => (
            <Link
              key={cond.slug}
              href={`/condicion/${cond.slug}`}
              className="block px-5 py-3 hover:bg-gray-50 text-[#0F172A] hover:text-[#3AA6B9] transition-colors border-b border-gray-100 last:border-0"
              onClick={() => setQuery("")}
            >
              <span className="font-medium">{cond.nombre}</span>
              <p className="text-xs text-[#454F5E] mt-0.5 truncate">{cond.descripcion}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

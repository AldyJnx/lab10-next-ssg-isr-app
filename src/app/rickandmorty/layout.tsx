import { ReactNode } from "react";
import { Metadata } from "next";
import Link from "next/link";
import { IoPlanet, IoSearch, IoHome } from "react-icons/io5";

export const metadata: Metadata = {
  title: "Rick and Morty - Next.js",
  description: "Explora el multiverso de Rick and Morty",
};

interface RickAndMortyLayoutProps {
  children: ReactNode;
}

export default function RickAndMortyLayout({
  children,
}: RickAndMortyLayoutProps) {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-emerald-900 to-slate-900">
      <nav className="bg-black/40 backdrop-blur-sm sticky top-0 z-50 border-b border-emerald-500/20">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between flex-wrap gap-3">
          <Link
            href="/rickandmorty"
            className="text-emerald-300 text-2xl font-bold hover:text-emerald-200 transition flex items-center gap-2"
          >
            <IoPlanet size={30} /> Rick and Morty
          </Link>

          <div className="flex gap-2">
            <Link
              href="/"
              className="px-4 py-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition flex items-center gap-2 text-sm"
            >
              <IoHome size={18} /> Inicio
            </Link>
            <Link
              href="/rickandmorty"
              className="px-4 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-500 transition flex items-center gap-2 text-sm"
            >
              <IoPlanet size={18} /> Personajes
            </Link>
            <Link
              href="/rickandmorty/search"
              className="px-4 py-2 rounded-lg bg-cyan-600 text-white hover:bg-cyan-500 transition flex items-center gap-2 text-sm"
            >
              <IoSearch size={18} /> Búsqueda
            </Link>
          </div>
        </div>
      </nav>
      {children}
    </div>
  );
}

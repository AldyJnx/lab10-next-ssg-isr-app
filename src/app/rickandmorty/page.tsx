import Link from "next/link";
import Image from "next/image";
import { IoList, IoSearch } from "react-icons/io5";
import { getFirstPage } from "@/lib/rickandmorty";

// SSR + cache forzado = SSG.
// Pre-renderizamos la primera página (20 personajes) en build con cache forzado.
// La navegación al total de personajes se hace vía /rickandmorty/search (CSR).

const statusColor: Record<string, string> = {
  Alive: "bg-emerald-500",
  Dead: "bg-red-500",
  unknown: "bg-gray-400",
};

export default async function RickAndMortyHome() {
  const { results, info } = await getFirstPage();

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-2">
          <h1 className="text-4xl font-bold text-white drop-shadow-lg flex items-center gap-3">
            <IoList size={40} /> Personajes (SSG)
          </h1>
          <Link
            href="/rickandmorty/search"
            className="inline-flex items-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white font-semibold py-2 px-4 rounded-lg transition"
          >
            <IoSearch size={18} /> Buscar entre los {info.count}
          </Link>
        </div>
        <p className="text-emerald-200 mb-8">
          Mostrando {results.length} de {info.count} personajes — generados
          estáticamente en build (cache: force-cache).
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {results.map((c) => (
            <Link
              key={c.id}
              href={`/rickandmorty/character/${c.id}`}
              className="group transform transition hover:scale-105"
            >
              <div className="bg-slate-800/70 backdrop-blur rounded-xl shadow-lg overflow-hidden border border-emerald-500/10 hover:border-emerald-400/40 hover:shadow-emerald-500/20 hover:shadow-2xl">
                <div className="relative w-full aspect-square bg-slate-900">
                  <Image
                    src={c.image}
                    alt={c.name}
                    fill
                    sizes="(max-width:768px) 50vw, (max-width:1024px) 25vw, 20vw"
                    loading="lazy"
                    className="object-cover"
                  />
                  <span
                    className={`absolute top-2 right-2 ${statusColor[c.status] || "bg-gray-400"} text-white text-xs font-semibold px-2 py-1 rounded-full`}
                  >
                    {c.status}
                  </span>
                </div>
                <div className="p-4">
                  <h2 className="text-white font-bold text-lg truncate group-hover:text-emerald-300">
                    {c.name}
                  </h2>
                  <p className="text-gray-400 text-sm">
                    {c.species} · {c.gender}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

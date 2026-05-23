"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { IoSearch, IoAlertCircle } from "react-icons/io5";
import {
  RMCharacter,
  RMCharactersResponse,
  RMSearchFilters,
} from "@/types/rickandmorty";

const statusColor: Record<string, string> = {
  Alive: "bg-emerald-500",
  Dead: "bg-red-500",
  unknown: "bg-gray-400",
};

export default function SearchPage() {
  const [filters, setFilters] = useState<RMSearchFilters>({
    name: "",
    status: "",
    type: "",
    gender: "",
  });
  const [results, setResults] = useState<RMCharacter[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // CSR: useEffect dispara la búsqueda en tiempo real con debounce.
  useEffect(() => {
    const handler = setTimeout(async () => {
      const params = new URLSearchParams();
      if (filters.name.trim()) params.set("name", filters.name.trim());
      if (filters.status) params.set("status", filters.status);
      if (filters.type.trim()) params.set("type", filters.type.trim());
      if (filters.gender) params.set("gender", filters.gender);

      if ([...params].length === 0) {
        setResults([]);
        setError(null);
        return;
      }

      setLoading(true);
      setError(null);
      try {
        const res = await fetch(
          `https://rickandmortyapi.com/api/character/?${params.toString()}`,
          { cache: "no-store" },
        );
        if (res.status === 404) {
          setResults([]);
          setError("No se encontraron personajes con esos filtros.");
        } else if (!res.ok) {
          throw new Error("Error en la búsqueda");
        } else {
          const data: RMCharactersResponse = await res.json();
          setResults(data.results);
        }
      } catch (e) {
        setError(e instanceof Error ? e.message : "Error desconocido");
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => clearTimeout(handler);
  }, [filters]);

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-2 drop-shadow-lg flex items-center gap-3">
          <IoSearch size={40} /> Búsqueda en tiempo real (CSR)
        </h1>
        <p className="text-emerald-200 mb-8">
          Filtra por nombre, status, tipo y género usando useState + useEffect.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8 bg-slate-800/60 backdrop-blur p-6 rounded-xl border border-emerald-500/10">
          <div>
            <label className="block text-sm font-semibold text-emerald-200 mb-1">
              Nombre
            </label>
            <input
              type="text"
              value={filters.name}
              onChange={(e) =>
                setFilters((f) => ({ ...f, name: e.target.value }))
              }
              placeholder="Rick, Morty…"
              className="w-full bg-slate-900 text-white border border-slate-700 rounded-lg px-3 py-2 focus:outline-none focus:border-emerald-400"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-emerald-200 mb-1">
              Status
            </label>
            <select
              value={filters.status}
              onChange={(e) =>
                setFilters((f) => ({
                  ...f,
                  status: e.target.value as RMSearchFilters["status"],
                }))
              }
              className="w-full bg-slate-900 text-white border border-slate-700 rounded-lg px-3 py-2 focus:outline-none focus:border-emerald-400"
            >
              <option value="">Todos</option>
              <option value="alive">Alive</option>
              <option value="dead">Dead</option>
              <option value="unknown">Unknown</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-emerald-200 mb-1">
              Type
            </label>
            <input
              type="text"
              value={filters.type}
              onChange={(e) =>
                setFilters((f) => ({ ...f, type: e.target.value }))
              }
              placeholder="Genetic experiment…"
              className="w-full bg-slate-900 text-white border border-slate-700 rounded-lg px-3 py-2 focus:outline-none focus:border-emerald-400"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-emerald-200 mb-1">
              Gender
            </label>
            <select
              value={filters.gender}
              onChange={(e) =>
                setFilters((f) => ({
                  ...f,
                  gender: e.target.value as RMSearchFilters["gender"],
                }))
              }
              className="w-full bg-slate-900 text-white border border-slate-700 rounded-lg px-3 py-2 focus:outline-none focus:border-emerald-400"
            >
              <option value="">Todos</option>
              <option value="female">Female</option>
              <option value="male">Male</option>
              <option value="genderless">Genderless</option>
              <option value="unknown">Unknown</option>
            </select>
          </div>
        </div>

        {loading && (
          <p className="text-emerald-300 mb-4">Buscando personajes…</p>
        )}

        {error && (
          <div className="flex items-center gap-2 text-yellow-300 bg-yellow-500/10 border border-yellow-500/30 rounded-lg px-4 py-3 mb-6">
            <IoAlertCircle size={20} /> {error}
          </div>
        )}

        {!loading && !error && results.length === 0 && (
          <p className="text-gray-400">
            Escribe o selecciona algún filtro para iniciar la búsqueda.
          </p>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {results.map((c) => (
            <Link
              key={c.id}
              href={`/rickandmorty/character/${c.id}`}
              className="group transform transition hover:scale-105"
            >
              <div className="bg-slate-800/70 backdrop-blur rounded-xl shadow-lg overflow-hidden border border-emerald-500/10 hover:border-emerald-400/40">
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

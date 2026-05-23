import Link from "next/link";
import { IoGameController, IoPlanet } from "react-icons/io5";

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-purple-950 to-emerald-950 flex items-center justify-center p-8">
      <div className="max-w-4xl w-full">
        <h1 className="text-5xl md:text-6xl font-extrabold text-white text-center mb-12 drop-shadow-lg">
          Laboratorio 10
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            href="/pokemon"
            className="group bg-slate-800/70 backdrop-blur border border-purple-500/20 hover:border-purple-400/60 rounded-2xl p-8 transition transform hover:scale-105 shadow-xl hover:shadow-purple-500/30"
          >
            <IoGameController
              size={64}
              className="text-purple-300 mb-4 group-hover:text-purple-200"
            />
            <h2 className="text-3xl font-bold text-white mb-2">
              Pokédex (ISR)
            </h2>
            <p className="text-slate-300">
              151 Pokémon generados con SSG + revalidación cada 24 horas.
              Rutas dinámicas /pokemon/[name].
            </p>
          </Link>

          <Link
            href="/rickandmorty"
            className="group bg-slate-800/70 backdrop-blur border border-emerald-500/20 hover:border-emerald-400/60 rounded-2xl p-8 transition transform hover:scale-105 shadow-xl hover:shadow-emerald-500/30"
          >
            <IoPlanet
              size={64}
              className="text-emerald-300 mb-4 group-hover:text-emerald-200"
            />
            <h2 className="text-3xl font-bold text-white mb-2">
              Rick and Morty
            </h2>
            <p className="text-slate-300">
              Lista SSG con cache forzado, búsqueda en tiempo real (CSR) y
              detalle por id con ISR de 10 días.
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}

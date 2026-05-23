import Link from "next/link";
import { IoSearch, IoArrowBack } from "react-icons/io5";

export default function PokemonNotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center p-8">
      <div className="max-w-lg w-full bg-white rounded-2xl shadow-2xl p-10 text-center">
        <IoSearch size={80} className="mx-auto text-yellow-500 mb-4" />
        <h2 className="text-6xl font-extrabold text-gray-800 mb-2">404</h2>
        <h3 className="text-2xl font-bold text-gray-700 mb-2">
          Pokémon no encontrado
        </h3>
        <p className="text-gray-500 mb-8">
          El Pokémon que buscas no existe o aún no fue capturado.
        </p>

        <Link
          href="/pokemon"
          className="inline-flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition"
        >
          <IoArrowBack size={20} /> Volver al Pokédex
        </Link>
      </div>
    </div>
  );
}

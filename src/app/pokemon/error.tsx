"use client";

import { useEffect } from "react";
import Link from "next/link";
import { IoAlertCircle, IoRefresh, IoArrowBack } from "react-icons/io5";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function PokemonError({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error("[Pokédex Error]", error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-8">
      <div className="max-w-lg w-full bg-white rounded-2xl shadow-2xl p-10 text-center">
        <IoAlertCircle size={80} className="mx-auto text-red-500 mb-4" />
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          ¡Algo salió mal!
        </h2>
        <p className="text-gray-600 mb-2">
          Ocurrió un problema cargando la información del Pokédex.
        </p>
        {error?.message && (
          <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2 mb-6">
            {error.message}
          </p>
        )}

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => reset()}
            className="inline-flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition"
          >
            <IoRefresh size={20} /> Reintentar
          </button>
          <Link
            href="/pokemon"
            className="inline-flex items-center justify-center gap-2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 px-6 rounded-lg transition"
          >
            <IoArrowBack size={20} /> Volver al Pokédex
          </Link>
        </div>
      </div>
    </div>
  );
}

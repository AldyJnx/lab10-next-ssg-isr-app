import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCharacterById, getFirstPage } from "@/lib/rickandmorty";

interface CharacterPageProps {
  params: Promise<{ id: string }>;
}

// ISR: revalida cada 10 días a nivel de segmento.
// Justificación: los detalles cambian con muy baja frecuencia,
// pero queremos absorber actualizaciones tardías sin reconstruir el sitio.
export const revalidate = 864000; // 60 * 60 * 24 * 10

// SSG: pre-renderiza los primeros 20 personajes en build (1 sola request a la API).
// El resto se generan bajo demanda en la primera visita gracias a
// `dynamicParams = true` (default) y se cachean por 10 días vía ISR.
export async function generateStaticParams() {
  const first = await getFirstPage();
  return first.results.map((c) => ({ id: String(c.id) }));
}

export async function generateMetadata({
  params,
}: CharacterPageProps): Promise<Metadata> {
  const { id } = await params;
  const character = await getCharacterById(Number(id));
  if (!character) return { title: "Personaje no encontrado" };
  return {
    title: `${character.name} - Rick and Morty`,
    description: `Información de ${character.name} (${character.species}).`,
  };
}

const statusColor: Record<string, string> = {
  Alive: "bg-emerald-500",
  Dead: "bg-red-500",
  unknown: "bg-gray-400",
};

export default async function CharacterDetail({ params }: CharacterPageProps) {
  const { id } = await params;
  const character = await getCharacterById(Number(id));
  if (!character) notFound();

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto bg-slate-800/80 backdrop-blur rounded-2xl shadow-2xl overflow-hidden border border-emerald-500/20">
        <div className="bg-linear-to-r from-emerald-700 via-emerald-600 to-cyan-700 p-8">
          <h1 className="text-5xl font-bold text-white">{character.name}</h1>
          <p className="text-emerald-100 text-xl mt-2">
            #{character.id.toString().padStart(3, "0")} · {character.species}
          </p>
        </div>

        <div className="p-8">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="shrink-0 flex justify-center">
              <div className="relative w-64 h-64 rounded-xl overflow-hidden border-4 border-emerald-500/40 shadow-xl">
                <Image
                  src={character.image}
                  alt={character.name}
                  fill
                  sizes="256px"
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            <div className="flex-1 text-gray-200">
              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-3 text-emerald-300">
                  Información general
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <p>
                    <strong className="text-emerald-200">Status:</strong>{" "}
                    <span
                      className={`${statusColor[character.status] || "bg-gray-400"} text-white px-2 py-0.5 rounded-full text-xs font-semibold`}
                    >
                      {character.status}
                    </span>
                  </p>
                  <p>
                    <strong className="text-emerald-200">Género:</strong>{" "}
                    {character.gender}
                  </p>
                  <p>
                    <strong className="text-emerald-200">Especie:</strong>{" "}
                    {character.species}
                  </p>
                  <p>
                    <strong className="text-emerald-200">Tipo:</strong>{" "}
                    {character.type || "—"}
                  </p>
                  <p>
                    <strong className="text-emerald-200">Origen:</strong>{" "}
                    {character.origin.name}
                  </p>
                  <p>
                    <strong className="text-emerald-200">Ubicación:</strong>{" "}
                    {character.location.name}
                  </p>
                  <p>
                    <strong className="text-emerald-200">Creado:</strong>{" "}
                    {new Date(character.created).toLocaleDateString("es-PE")}
                  </p>
                  <p>
                    <strong className="text-emerald-200">URL API:</strong>{" "}
                    <a
                      href={character.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cyan-300 hover:underline break-all"
                    >
                      {character.url}
                    </a>
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-3 text-emerald-300">
                  Episodios ({character.episode.length})
                </h3>
                <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto pr-2">
                  {character.episode.map((ep) => {
                    const epId = ep.split("/").pop();
                    return (
                      <span
                        key={ep}
                        className="bg-slate-900 text-emerald-200 text-xs font-mono px-2 py-1 rounded border border-emerald-500/20"
                      >
                        Ep {epId}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-8 bg-slate-900/60 flex flex-wrap gap-3">
          <Link
            href="/rickandmorty"
            className="inline-block bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-6 rounded-lg transition"
          >
            ← Volver a personajes
          </Link>
          <Link
            href="/rickandmorty/search"
            className="inline-block bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 px-6 rounded-lg transition"
          >
            Ir a búsqueda
          </Link>
        </div>
      </div>
    </div>
  );
}

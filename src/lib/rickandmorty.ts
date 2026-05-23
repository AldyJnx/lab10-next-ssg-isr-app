import { cache } from "react";
import {
  RMCharacter,
  RMCharactersResponse,
} from "@/types/rickandmorty";

const TEN_DAYS = 60 * 60 * 24 * 10;

export const getFirstPage = cache(
  async (): Promise<RMCharactersResponse> =>
    fetchJson<RMCharactersResponse>("https://rickandmortyapi.com/api/character"),
);

export const getAllCharacters = cache(async (): Promise<RMCharacter[]> => {
  const first = await getFirstPage();
  const totalPages = first.info.pages;
  const all: RMCharacter[] = [...first.results];

  for (let page = 2; page <= totalPages; page++) {
    await sleep(120);
    const data = await fetchJson<RMCharactersResponse>(
      `https://rickandmortyapi.com/api/character?page=${page}`,
    );
    all.push(...data.results);
  }
  return all;
});

export const getCharacterById = cache(
  async (id: number): Promise<RMCharacter | null> => {
    try {
      return await fetchJson<RMCharacter>(
        `https://rickandmortyapi.com/api/character/${id}`,
      );
    } catch {
      return null;
    }
  },
);

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

async function fetchJson<T>(url: string, retries = 6): Promise<T> {
  let lastStatus = 0;
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, { next: { revalidate: TEN_DAYS } });
      lastStatus = res.status;
      if (res.ok) {
        const text = await res.text();
        try {
          return JSON.parse(text) as T;
        } catch {
        }
      }
      if (res.status === 404) {
        throw new Error(`Recurso no encontrado: ${url}`);
      }
    } catch (e) {
      if (e instanceof Error && e.message.startsWith("Recurso no encontrado")) {
        throw e;
      }
    }
    if (attempt < retries) {
      const backoff = 1500 * Math.pow(2, attempt - 1); 
      await sleep(backoff);
    }
  }
  throw new Error(
    `No se pudo obtener JSON de ${url} (último status ${lastStatus})`,
  );
}

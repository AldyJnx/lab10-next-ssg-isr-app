export interface RMInfo {
  count: number;
  pages: number;
  next: string | null;
  prev: string | null;
}

export interface RMOrigin {
  name: string;
  url: string;
}

export interface RMLocation {
  name: string;
  url: string;
}

export type RMStatus = "Alive" | "Dead" | "unknown";
export type RMGender = "Female" | "Male" | "Genderless" | "unknown";

export interface RMCharacter {
  id: number;
  name: string;
  status: RMStatus;
  species: string;
  type: string;
  gender: RMGender;
  origin: RMOrigin;
  location: RMLocation;
  image: string;
  episode: string[];
  url: string;
  created: string;
}

export interface RMCharactersResponse {
  info: RMInfo;
  results: RMCharacter[];
}

export interface RMSearchFilters {
  name: string;
  status: "" | "alive" | "dead" | "unknown";
  type: string;
  gender: "" | "female" | "male" | "genderless" | "unknown";
}

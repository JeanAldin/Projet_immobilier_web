/** 700000 -> "700 000" (formatage déterministe, identique serveur/navigateur). */
export const num = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f");
export const eur = (n: number) => `${num(n)}€`;

export const AREA_NAME = "Sud Paris";

/* --------------------------- Indicateurs --------------------------- */
export interface Stat { id: string; title: string; value: number; info: string; highlight?: boolean }

export const STATS: Stat[] = [
  { id: "population", title: "Population (2023)", value: 700000, info: "Nombre d'habitants du territoire en 2023." },
  { id: "logements", title: "Logements (2023)", value: 402327, info: "Nombre total de logements du territoire en 2023." },
  { id: "hlm", title: "Nombre de logements locatifs des bailleurs sociaux (2021)", value: 83038, info: "Logements locatifs sociaux recensés en 2021.", highlight: true },
];

/* ------------------------ Chiffre d'affaires ------------------------ */
export const MONTHS = [
  { short: "J", full: "Janvier" }, { short: "F", full: "Février" }, { short: "M", full: "Mars" },
  { short: "A", full: "Avril" }, { short: "M", full: "Mai" }, { short: "J", full: "Juin" },
  { short: "J", full: "Juillet" }, { short: "A", full: "Août" }, { short: "S", full: "Septembre" },
  { short: "O", full: "Octobre" }, { short: "N", full: "Novembre" }, { short: "D", full: "Décembre" },
];

/** Données de démonstration (en €) : remplacez-les par un appel à votre API. */
export const CA_LOCATION = [19200, 19450, 19700, 20000, 20450, 20900, 21200, 21050, 21600, 21900, 22150, 22005];
export const CA_ACHAT = [42000, 0, 128000, 76000, 0, 215000, 94000, 61000, 0, 143000, 187000, 112000];

/* ----------------------- Répartition des biens ----------------------- */
export const REPARTITION = [
  { name: "Location", value: 31, color: "#3dc9b0" },
  { name: "Vente", value: 7, color: "#1f2423" },
];

/* ------------------------------ Carte ------------------------------ */
export interface Point { id: number; lat: number; lng: number; type: string }

/** Points de démonstration (générés de façon déterministe autour du Sud de Paris). */
export const POINTS: Point[] = (() => {
  let seed = 7;
  const rand = () => (seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296;
  const types = ["Collectif", "Maison", "Studio", "Appartement"];
  return Array.from({ length: 34 }, (_, id) => ({
    id,
    lat: 48.8165 + rand() * 0.03,
    lng: 2.305 + rand() * 0.05,
    type: types[Math.floor(rand() * types.length)],
  }));
})();
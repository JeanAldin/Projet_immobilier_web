export type Status = "admin" | "user";

export const STATUS_LABEL: Record<Status, string> = { admin: "Admin", user: "User" };

export interface User { id: number; name: string; tel: string; status: Status }
export interface Client { id: number; name: string; tel: string; email: string }

/** Données de démonstration : remplacez-les par un appel à votre API. */
export const USERS: User[] = [
  { id: 1, name: "Diego Martin", tel: "034 12 345 67", status: "admin" },
  { id: 2, name: "Sofia Rakoto", tel: "033 45 678 90", status: "user" },
  { id: 3, name: "Hery Andrianina", tel: "032 11 222 33", status: "user" },
  { id: 4, name: "Lina Rasoamanana", tel: "034 98 765 43", status: "admin" },
  { id: 5, name: "Tojo Randria", tel: "038 55 444 21", status: "user" },
  { id: 6, name: "Mialy Rabe", tel: "032 77 888 12", status: "user" },
  { id: 7, name: "Faly Razafy", tel: "033 09 876 54", status: "user" },
  { id: 8, name: "Noro Ravelo", tel: "034 31 415 92", status: "user" },
];

export const CLIENTS: Client[] = [
  { id: 1, name: "Jean Rakotoarivelo", tel: "034 20 111 01", email: "jean.rakotoarivelo.immobilier@entreprise-exemple.com" },
  { id: 2, name: "Claire Dubois", tel: "033 20 111 02", email: "claire.dubois@exemple.com" },
  { id: 3, name: "Antoine Moreau", tel: "032 20 111 03", email: "a.moreau@exemple.com" },
  { id: 4, name: "Fanja Andriamihaja", tel: "034 20 111 04", email: "fanja.andriamihaja@exemple.mg" },
  { id: 5, name: "Marie Lambert", tel: "038 20 111 05", email: "marie.lambert@exemple.com" },
  { id: 6, name: "Rado Rasolofo", tel: "033 20 111 06", email: "rado.rasolofo@exemple.mg" },
  { id: 7, name: "Julie Bernard", tel: "032 20 111 07", email: "julie.bernard@exemple.com" },
  { id: 8, name: "Hasina Ratsimba", tel: "034 20 111 08", email: "hasina.ratsimba@exemple.mg" },
];

/** « Diego Martin » -> « DM » */
export const initials = (name: string) =>
  name.trim().split(/\s+/).slice(0, 2).map((p) => p[0]?.toUpperCase() ?? "").join("");

export const digits = (s: string) => s.replace(/\D/g, "");
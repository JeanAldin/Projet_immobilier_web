import type { Status, User } from "./data";

export interface NewUser { name: string; tel: string; status: Status }

/**
 * Enregistre un utilisateur.
 * À remplacer par l'appel à votre API (NestJS), par exemple :
 *
 *   const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users`, {
 *     method: "POST",
 *     headers: { "Content-Type": "application/json" },
 *     body: JSON.stringify(input),
 *   });
 *   if (!res.ok) throw new Error("Échec de l'ajout");
 *   return res.json();
 */
export async function createUser(input: NewUser): Promise<User> {
  await new Promise((resolve) => setTimeout(resolve, 500)); // simulation
  return { id: Date.now(), ...input };
}
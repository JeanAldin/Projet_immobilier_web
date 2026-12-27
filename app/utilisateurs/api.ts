import type { Status, User } from "./data";

export interface NewUser { name: string; tel: string; status: Status; password: string }

/**
 * Enregistre un utilisateur.
 * Le mot de passe part uniquement vers l'API (en HTTPS) : c'est elle qui doit le hacher (bcrypt, argon2…).
 * Il ne revient jamais dans l'objet User, donc il n'est jamais affiché ni conservé dans l'interface.
 *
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
  const { name, tel, status } = input;
  return { id: Date.now(), name, tel, status };
}
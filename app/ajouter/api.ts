/**
 * Enregistre un bien.
 * À remplacer par l'appel à votre API (NestJS), par exemple :
 *
 *   const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/biens`, { method: "POST", body: data });
 *   if (!res.ok) throw new Error("Échec de l'enregistrement");
 */
export async function createBien(data: FormData): Promise<void> {
  void data;
  await new Promise((resolve) => setTimeout(resolve, 700)); // simulation
}
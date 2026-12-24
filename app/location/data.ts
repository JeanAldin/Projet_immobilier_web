/** Prénom affiché dans « Bonjour, … » (à remplacer par l'utilisateur connecté). */
export const USER_NAME = "Diego";
 
/** 249605 -> "249 605€" (formatage déterministe, identique serveur/navigateur). */
export const eur = (n: number) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f")}€`;
 
/* ------------------------------ KPI ------------------------------ */
export interface Kpi { id: string; label: string; value: string; note: string; tone: "green" | "red" }
 
export const KPIS: Kpi[] = [
  { id: "biens", label: "Biens", value: "38", note: "31 occupé(s)", tone: "green" },
  { id: "baux", label: "Baux actifs", value: "31", note: "24 locataire(s)", tone: "green" },
  { id: "encaisse", label: "Encaissé (12 mois)", value: eur(249605), note: "Loyers payés", tone: "green" },
  { id: "aencaisser", label: "À encaisser", value: eur(0), note: "0 loyer(s) à venir", tone: "green" },
  { id: "impayes", label: "Impayés", value: eur(19295), note: "22 loyer(s) en retard", tone: "red" },
];
 
/* --------------------------- Échéances --------------------------- */
export type EventType = "encaisser" | "retard" | "revision" | "travaux" | "tache";
 
export const TYPE_ORDER: EventType[] = ["encaisser", "retard", "revision", "travaux", "tache"];
 
export const EVENT_TYPES: Record<EventType, { label: string; color: string }> = {
  encaisser: { label: "Loyer à encaisser", color: "#1f3d2e" },
  retard: { label: "Loyer en retard", color: "#c8383b" },
  revision: { label: "Révision des loyers", color: "#7b5cc4" },
  travaux: { label: "Travaux", color: "#e08a2e" },
  tache: { label: "Tâche", color: "#3b6fd8" },
};
 
export interface CalEvent { date: Date; type: EventType; title: string; property: string }
 
/** Échéances de démonstration : elles se répètent chaque mois, au même jour. */
const RECURRING: { day: number; type: EventType; title: string; property: string }[] = [
  { day: 1, type: "tache", title: "Quittances à envoyer", property: "IX - Appartement 05" },
  { day: 5, type: "retard", title: "Loyer en retard", property: "IX - Appartement 03" },
  { day: 8, type: "encaisser", title: "Loyer à encaisser", property: "IX - Appartement 02" },
  { day: 12, type: "tache", title: "Visite de contrôle", property: "IX - Appartement 04" },
  { day: 15, type: "tache", title: "Relance impayé", property: "IX - Appartement 02" },
  { day: 18, type: "travaux", title: "Intervention plomberie", property: "IX - Studio 01" },
  { day: 22, type: "tache", title: "État des lieux de sortie", property: "IX - Appartement 05" },
  { day: 25, type: "tache", title: "Renouvellement d'assurance", property: "IX - Appartement 02" },
  { day: 28, type: "revision", title: "Révision annuelle du loyer", property: "IX - Appartement 04" },
  { day: 30, type: "tache", title: "Régularisation des charges", property: "IX - Appartement 03" },
];
 
/** Remplacez cette fonction par un appel à votre API (échéances d'un jour donné). */
export function eventsOn(d: Date): CalEvent[] {
  return RECURRING.filter((e) => e.day === d.getDate()).map((e) => ({ ...e, date: d }));
}
 
/* ----------------------------- Biens ----------------------------- */
export interface Bien {
  id: number;
  name: string;
  city: string;
  status: "occupe" | "vacant";
  rent: number;
  lat: number;
  lng: number;
}
 
export const BIENS: Bien[] = [
  { id: 1, name: "IX - Appartement 02", city: "Ixelles", status: "occupe", rent: 765, lat: 50.8333, lng: 4.3667 },
  { id: 2, name: "IX - Appartement 03", city: "Ixelles", status: "occupe", rent: 880, lat: 50.8368, lng: 4.3721 },
  { id: 3, name: "IX - Appartement 04", city: "Ixelles", status: "occupe", rent: 995, lat: 50.8301, lng: 4.3598 },
  { id: 4, name: "IX - Appartement 05", city: "Ixelles", status: "occupe", rent: 1110, lat: 50.8346, lng: 4.3782 },
  { id: 5, name: "IX - Studio 01", city: "Ixelles", status: "occupe", rent: 650, lat: 50.8279, lng: 4.3689 },
  { id: 6, name: "LL - Appartement 01", city: "Lille", status: "occupe", rent: 720, lat: 50.6292, lng: 3.0573 },
  { id: 7, name: "LG - Studio 02", city: "Liège", status: "vacant", rent: 540, lat: 50.6326, lng: 5.5797 },
  { id: 8, name: "RO - Appartement 01", city: "Rouen", status: "vacant", rent: 690, lat: 49.4432, lng: 1.0993 },
  { id: 9, name: "BR - Maison 01", city: "Bruges", status: "occupe", rent: 1250, lat: 51.2093, lng: 3.2247 },
];
 
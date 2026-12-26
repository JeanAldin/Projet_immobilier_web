 /* Données et règles du formulaire « Ajouter un bien » */

export const MAX_PHOTO_MB = 5;

/** La photo principale (1ʳᵉ photo) est-elle obligatoire ? Mettez false pour la rendre facultative. */
export const PHOTO_REQUIRED = false;

/** Centre de la carte à l'ouverture de l'étape « Localisation » (Antananarivo). À adapter à votre zone. */
export const DEFAULT_CENTER = { lat: -18.8792, lng: 47.5079 };

export const STEPS = [
  { id: "bien", label: "Le bien", title: "Informations du bien", sub: "Décrivez le bien et ajoutez jusqu'à 3 photos." },
  { id: "proprietaire", label: "Propriétaire", title: "Informations du propriétaire", sub: "Coordonnées du propriétaire et type de service." },
  { id: "localisation", label: "Localisation", title: "Informations géographiques", sub: "Indiquez le quartier et placez le bien sur la carte." },
] as const;

/** Champs (clés d'erreur) de chaque étape, pour compter les erreurs à corriger. */
export const STEP_FIELDS: string[][] = [
  ["type", "chambres", "superficie", "photo0", "photo1", "photo2"],
  ["nom", "prenom", "tel", "service"],
  ["quartier", "gps"],
];

export const TYPES = [
  { value: "appartement", label: "Appartement" },
  { value: "maison", label: "Maison" },
  { value: "villa", label: "Villa" },
  { value: "studio", label: "Studio" },
  { value: "terrain", label: "Terrain" },
  { value: "bureau", label: "Bureau / local commercial" },
];

export const SERVICES = [
  { value: "vente", label: "À vendre" },
  { value: "location", label: "Location" },
];

export interface Values {
  type: string;
  chambres: string;
  superficie: string;
  photos: (File | null)[]; // 3 champs photo
  nom: string;
  prenom: string;
  tel: string;
  service: string;
  quartier: string;
  lat: number | null;
  lng: number | null;
}

export type Errors = Record<string, string>;

export const initialValues = (): Values => ({
  type: "", chambres: "", superficie: "", photos: [null, null, null],
  nom: "", prenom: "", tel: "", service: "",
  quartier: "", lat: null, lng: null,
});

/** Valide une étape et renvoie les erreurs par champ (objet vide = étape valide). */
export function validateStep(step: number, v: Values): Errors {
  const e: Errors = {};

  if (step === 0) {
    if (!v.type) e.type = "Choisissez un type de bien.";
    if (v.type !== "terrain") {
      const n = Number(v.chambres);
      if (v.chambres.trim() === "" || !Number.isInteger(n) || n < 0 || n > 50)
        e.chambres = "Indiquez un nombre de chambres valide (0 à 50).";
    }
    if (v.superficie.trim() === "" || !(Number(v.superficie) > 0))
      e.superficie = "Indiquez une superficie supérieure à 0.";
    if (PHOTO_REQUIRED && !v.photos[0]) e.photo0 = "Ajoutez au moins la photo principale.";
  }

  if (step === 1) {
    if (!v.nom.trim()) e.nom = "Le nom est obligatoire.";
    if (!v.prenom.trim()) e.prenom = "Le prénom est obligatoire.";
    const digits = v.tel.replace(/\D/g, "");
    if (digits.length < 8 || digits.length > 15) e.tel = "Numéro de téléphone invalide.";
    if (!v.service) e.service = "Choisissez le type de service.";
  }

  if (step === 2) {
    if (!v.quartier.trim()) e.quartier = "Indiquez le quartier.";
    if (v.lat === null || v.lng === null) e.gps = "Cliquez sur la carte pour choisir la position du bien.";
  }

  return e;
}

/** Corps de la requête d'enregistrement (multipart, photos incluses). */
export function toFormData(v: Values): FormData {
  const f = new FormData();
  f.set("type", v.type);
  if (v.type !== "terrain") f.set("chambres", v.chambres);
  f.set("superficie", v.superficie);
  f.set("nom", v.nom.trim());
  f.set("prenom", v.prenom.trim());
  f.set("telephone", v.tel.trim());
  f.set("service", v.service);
  f.set("quartier", v.quartier.trim());
  f.set("latitude", String(v.lat));
  f.set("longitude", String(v.lng));
  v.photos.forEach((p) => p && f.append("photos", p));
  return f;
}
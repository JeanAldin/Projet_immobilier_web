 export type Mode = "rent" | "buy";
export type PlaceType = "apartment" | "house" | "office" | "room";
 
export interface Property {
  id: number;
  title: string;
  address: string;
  mode: Mode;
  type: PlaceType;
  price: number;
  bedrooms: number;
  baths: number;
  area: number;
  lat: number;
  lng: number;
  amenities: ("furnished" | "pets" | "parking")[];
  image: string;
}
 
const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=70`;
 
export const PROPERTIES: Property[] = [
  { id: 1, title: "Cozy Central Apartment", address: "El Camp d'En Grassot i Gràcia Nova, Barcelona", mode: "rent", type: "apartment", price: 5300, bedrooms: 1, baths: 1, area: 50, lat: 41.3892, lng: 2.1992, amenities: ["furnished", "parking"], image: img("photo-1555041469-a586c61ea9bc") },
  { id: 2, title: "Duplex in La Plata", address: "El Camp d'En Grassot i Gràcia Nova, Barcelona", mode: "rent", type: "apartment", price: 4800, bedrooms: 1, baths: 2, area: 75, lat: 41.3868, lng: 2.1968, amenities: ["furnished"], image: img("photo-1522771739844-6a9f6d5f14af") },
  { id: 3, title: "Sea-view Studio", address: "La Vila Olímpica del Poblenou, Barcelona", mode: "rent", type: "apartment", price: 3900, bedrooms: 0, baths: 1, area: 32, lat: 41.3902, lng: 2.2005, amenities: ["furnished", "pets"], image: img("photo-1502672260266-1c1ef2d93688") },
  { id: 4, title: "Family House near the Park", address: "Sant Martí, Barcelona", mode: "rent", type: "house", price: 5100, bedrooms: 3, baths: 2, area: 140, lat: 41.3858, lng: 2.2012, amenities: ["parking", "pets"], image: img("photo-1568605114967-8130f3a36994") },
  { id: 5, title: "Open-space Office", address: "Av. d'Icària, Barcelona", mode: "rent", type: "office", price: 2800, bedrooms: 0, baths: 1, area: 90, lat: 41.3915, lng: 2.1955, amenities: ["parking"], image: img("photo-1497366216548-37526070297c") },
  { id: 6, title: "Bright Room in Shared Flat", address: "Carrer de Pallars, Barcelona", mode: "rent", type: "room", price: 1200, bedrooms: 1, baths: 1, area: 18, lat: 41.3881, lng: 2.1928, amenities: ["furnished"], image: img("photo-1493809842364-78817add7ffb") },
  { id: 7, title: "Terrace Apartment", address: "Carrer de Marina, Barcelona", mode: "rent", type: "apartment", price: 3400, bedrooms: 2, baths: 1, area: 85, lat: 41.3840, lng: 2.1985, amenities: ["furnished", "parking", "pets"], image: img("photo-1560448204-e02f11c3d0e2") },
  { id: 8, title: "Loft by the Marina", address: "Port Olímpic, Barcelona", mode: "rent", type: "apartment", price: 900, bedrooms: 1, baths: 1, area: 40, lat: 41.3948, lng: 2.2058, amenities: [], image: img("photo-1484154218962-a197022b5858") },
  { id: 9, title: "Renovated 3-bed Apartment", address: "La Vila Olímpica del Poblenou, Barcelona", mode: "buy", type: "apartment", price: 485000, bedrooms: 3, baths: 2, area: 110, lat: 41.3889, lng: 2.1975, amenities: ["parking"], image: img("photo-1560185007-cde436f6a4d0") },
  { id: 10, title: "Design House with Garden", address: "Sant Martí, Barcelona", mode: "buy", type: "house", price: 1250000, bedrooms: 4, baths: 3, area: 210, lat: 41.3862, lng: 2.2009, amenities: ["parking", "pets"], image: img("photo-1564013799919-ab600027ffc6") },
];
 
export const CLUSTERS = [
  { lat: 41.3945, lng: 2.1925, count: 2 },
  { lat: 41.3871, lng: 2.1912, count: 2 },
  { lat: 41.3862, lng: 2.1935, count: 7 },
  { lat: 41.3905, lng: 2.1975, count: 3 },
  { lat: 41.3856, lng: 2.1990, count: 5 },
];
 
export const AREA_POLYGON: [number, number][] = [
  [41.3935, 2.1905], [41.3935, 2.2015], [41.3838, 2.2045],
  [41.3832, 2.1950], [41.3875, 2.1905],
];
 
export function inPolygon(lat: number, lng: number, poly: [number, number][]) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [yi, xi] = poly[i];
    const [yj, xj] = poly[j];
    if (xi > lng !== xj > lng && lat < ((yj - yi) * (lng - xi)) / (xj - xi) + yi)
      inside = !inside;
  }
  return inside;
}
 
export const BOUNDS: Record<Mode, [number, number]> = {
  rent: [0, 6000],
  buy: [0, 1500000],
};
 
export interface Quartier { id: string; label: string; lat: number; lng: number }
 
export const QUARTIERS: Quartier[] = [
  { id: "poblenou", label: "La Vila Olímpica del Poblenou", lat: 41.3889, lng: 2.1975 },
  { id: "gracia", label: "El Camp d'En Grassot i Gràcia Nova", lat: 41.4055, lng: 2.1745 },
  { id: "santmarti", label: "Sant Martí", lat: 41.3862, lng: 2.2009 },
  { id: "port", label: "Port Olímpic", lat: 41.3948, lng: 2.2058 },
];
 
/** Distance à vol d'oiseau en km (haversine). */
export function distanceKm(lat1: number, lng1: number, lat2: number, lng2: number) {
  const r = (d: number) => (d * Math.PI) / 180;
  const a =
    Math.sin(r(lat2 - lat1) / 2) ** 2 +
    Math.cos(r(lat1)) * Math.cos(r(lat2)) * Math.sin(r(lng2 - lng1) / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(a));
}
 
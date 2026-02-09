export const roomTypes = [
  "Salon",
  "Chambre",
  "Cuisine",
  "Salle de bain",
  "Bureau",
  "Salle a manger",
  "Entree",
  "Terrasse",
] as const;

export const themes = [
  "Moderne",
  "Minimaliste",
  "Industriel",
  "Scandinave",
  "Boheme",
  "Art Deco",
  "Rustique",
  "Contemporain",
] as const;

export type RoomType = (typeof roomTypes)[number];
export type Theme = (typeof themes)[number];

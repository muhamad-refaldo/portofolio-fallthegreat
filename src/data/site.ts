export type Lang = "en" | "id";
export type Localized = { en: string; id: string };
export type PortfolioTab = "projects" | "certificates";

export const site = {
  name: "Muhamad Refaldo",
  email: "dodohardcore43@gmail.com",
  phone: "0882 9675 9533",
  whatsapp: "6288296759533",
  location: {
    en: "Cibinong, Bogor, Indonesia",
    id: "Cibinong, Bogor, Indonesia",
  },
  portrait: "/images/refaldo-portrait.webp",
  version: "3.1.0",
} as const;

export function localized(value: Localized, lang: Lang): string {
  return value[lang];
}

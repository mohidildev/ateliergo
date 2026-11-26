export type AtelierStatus = "active" | "pending" | "blocked";

export type Atelier = {
  id: number;
  name: string;
  initials: string;
  district: string;
  rating: string;
  reviews: number;
  orders: number;
  phone: string;
  owner: string;
  services: string[];
  status: AtelierStatus;
};

export const ateliers: Atelier[] = [
  {
    id: 1,
    name: "Atelye Dream",
    initials: "AD",
    district: "Yunusobod",
    rating: "4.9",
    reviews: 120,
    orders: 18,
    phone: "+998 90 123 45 67",
    owner: "Dilnoza Karimova",
    services: ["Kostyum-shim", "Ko'ylaklar"],
    status: "active",
  },
  {
    id: 2,
    name: "Fashion Atelier",
    initials: "FA",
    district: "Mirzo Ulug'bek",
    rating: "4.8",
    reviews: 98,
    orders: 12,
    phone: "+998 91 987 65 43",
    owner: "Madina Rahimova",
    services: ["To'y liboslari", "Ayollar kiyimlari"],
    status: "active",
  },
  {
    id: 3,
    name: "Style House",
    initials: "SH",
    district: "Chilonzor",
    rating: "4.7",
    reviews: 75,
    orders: 9,
    phone: "+998 97 456 12 30",
    owner: "Malika Ismoilova",
    services: ["Shim toraytirish", "Ta'mirlash"],
    status: "active",
  },
  {
    id: 4,
    name: "Zilola Tikuvchilik",
    initials: "ZT",
    district: "Yakkasaroy",
    rating: "0",
    reviews: 0,
    orders: 0,
    phone: "+998 93 555 77 11",
    owner: "Zilola Samadova",
    services: ["Milliy liboslar", "Kashtachilik"],
    status: "pending",
  },
];

export const atelierStatusLabels: Record<AtelierStatus, string> = {
  active: "Faol",
  pending: "Tekshiruvda",
  blocked: "Bloklangan",
};

export const atelierStatusStyles: Record<AtelierStatus, string> = {
  active: "bg-[#ffdadb] text-[#4c0315]",
  pending: "bg-[#eae1da] text-[#635d58]",
  blocked: "bg-red-100 text-red-700",
};

export function getAtelier(id: string) {
  return ateliers.find((atelier) => String(atelier.id) === id);
}

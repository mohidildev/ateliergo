export type Category = {
  id: number;
  name: string;
  description: string;
  ateliers: number;
  orders: number;
  icon: string;
};

export const categories: Category[] = [
  {
    id: 1,
    name: "Kostyum-shim tikish",
    description: "Erkaklar va ayollar klassik bichimi",
    ateliers: 12,
    orders: 310,
    icon: "👔",
  },
  {
    id: 2,
    name: "Kundalik kiyimlar",
    description: "Har kungi qulay liboslar tikish",
    ateliers: 9,
    orders: 245,
    icon: "👕",
  },
  {
    id: 3,
    name: "Ko'ylak tikish",
    description: "Turli uslubdagi ko'ylaklar",
    ateliers: 8,
    orders: 198,
    icon: "👗",
  },
  {
    id: 4,
    name: "To'y liboslari",
    description: "Kelinning maxsus liboslari",
    ateliers: 6,
    orders: 142,
    icon: "💍",
  },
  {
    id: 5,
    name: "Shim toraytirish va kaltalatish",
    description: "Shimlarni o'lchamga moslashtirish",
    ateliers: 5,
    orders: 165,
    icon: "📏",
  },
  {
    id: 6,
    name: "Kiyim ta'mirlash",
    description: "Zamok, tugma va choklarni tiklash",
    ateliers: 4,
    orders: 98,
    icon: "🧵",
  },
  {
    id: 7,
    name: "Ayollar kiyimlari",
    description: "Maxsus dizayndagi ayollar liboslari",
    ateliers: 4,
    orders: 82,
    icon: "🪡",
  },
];

export function getCategory(id: string) {
  return categories.find((category) => String(category.id) === id);
}

export type OrderStatus =
  | "Yangi"
  | "Jarayonda"
  | "Tayyor"
  | "Yetkazildi"
  | "Bekor qilingan";

export type Order = {
  id: string;
  customer: string;
  phone: string;
  atelier: string;
  master: string;
  product: string;
  category: string;
  date: string;
  amount: number;
  status: OrderStatus;
};

export const orders: Order[] = [
  {
    id: "AT-9832",
    customer: "Madina Karimova",
    phone: "+998 90 123-45-67",
    atelier: "Zarqaynar Royal Atelier",
    master: "Shahlo Rahimova",
    product: "Kelinchak libosi",
    category: "To'y liboslari",
    date: "24.11.2026",
    amount: 2500000,
    status: "Jarayonda",
  },
  {
    id: "AT-9830",
    customer: "Jasur Aliyev",
    phone: "+998 93 456-78-90",
    atelier: "Moda Line Premium",
    master: "Feruza Yunusova",
    product: "Klassik kostyum",
    category: "Erkaklar kiyimi",
    date: "22.11.2026",
    amount: 1800000,
    status: "Tayyor",
  },
  {
    id: "AT-9829",
    customer: "Nilufar Saidova",
    phone: "+998 93 321-99-00",
    atelier: "Zarqaynar Royal Atelier",
    master: "Shahlo Rahimova",
    product: "Milliy Adras Nimcha",
    category: "Milliy liboslar",
    date: "18.11.2026",
    amount: 750000,
    status: "Yetkazildi",
  },
  {
    id: "AT-9825",
    customer: "Farrux Xolmatov",
    phone: "+998 99 711-22-33",
    atelier: "Usta Abbos Studiyasi",
    master: "Usta Abbos Qodirov",
    product: "Kashmiri Jun Palto",
    category: "Qishki kolleksiya",
    date: "15.11.2026",
    amount: 3200000,
    status: "Jarayonda",
  },
  {
    id: "AT-9821",
    customer: "Zuhra Po'latova",
    phone: "+998 90 999-54-32",
    atelier: "Moda Line Premium",
    master: "Feruza Yunusova",
    product: "Oqshom Libosi (Atlas)",
    category: "Kechki libos",
    date: "25.11.2026",
    amount: 1900000,
    status: "Yangi",
  },
  {
    id: "AT-9810",
    customer: "Otabek Ismoilov",
    phone: "+998 91 234-11-22",
    atelier: "Nafis Tikuvchilik",
    master: "Nafis jamoasi",
    product: "Erkaklar Kurtkasi",
    category: "Kiyim tikish",
    date: "10.11.2026",
    amount: 1100000,
    status: "Bekor qilingan",
  },
];

export const orderStatusStyles: Record<OrderStatus, string> = {
  Yangi: "bg-[#f5e4e7] text-[#4c0315]",
  Jarayonda: "bg-[#ffdadb] text-[#4c0315]",
  Tayyor: "bg-[#eae1da] text-[#635d58]",
  Yetkazildi: "bg-[#fbeaec] text-[#4c0315]",
  "Bekor qilingan": "bg-red-100 text-red-700",
};

export const formatMoney = (value: number) =>
  String(value).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " UZS";

export function getOrder(id: string) {
  return orders.find((order) => order.id === decodeURIComponent(id));
}

export type Customer = {
  id: number;
  name: string;
  email: string;
  phone: string;
  location: string;
  orders: number;
  spent: number;
  status: "Faol" | "Nofaol";
  joined: string;
};

export const customers: Customer[] = [
  {
    id: 1,
    name: "Madina Karimova",
    email: "madina@gmail.com",
    phone: "+998 90 123 45 67",
    location: "Toshkent shahri",
    orders: 12,
    spent: 2450000,
    status: "Faol",
    joined: "12.03.2025",
  },
  {
    id: 2,
    name: "Shahnoza Aliyeva",
    email: "shahnoza@gmail.com",
    phone: "+998 91 234 56 78",
    location: "Samarqand",
    orders: 8,
    spent: 1680000,
    status: "Faol",
    joined: "18.04.2025",
  },
  {
    id: 3,
    name: "Dilnoza Rasulova",
    email: "dilnoza@gmail.com",
    phone: "+998 93 345 67 89",
    location: "Buxoro",
    orders: 3,
    spent: 720000,
    status: "Nofaol",
    joined: "05.06.2025",
  },
  {
    id: 4,
    name: "Malika Sobirova",
    email: "malika@gmail.com",
    phone: "+998 94 456 78 90",
    location: "Toshkent shahri",
    orders: 15,
    spent: 3250000,
    status: "Faol",
    joined: "21.07.2025",
  },
  {
    id: 5,
    name: "Sevara Tursunova",
    email: "sevara@gmail.com",
    phone: "+998 95 567 89 01",
    location: "Andijon",
    orders: 5,
    spent: 950000,
    status: "Faol",
    joined: "09.08.2025",
  },
  {
    id: 6,
    name: "Zarina Ismoilova",
    email: "zarina@gmail.com",
    phone: "+998 97 678 90 12",
    location: "Farg'ona",
    orders: 2,
    spent: 430000,
    status: "Nofaol",
    joined: "14.09.2025",
  },
];

export const formatSpent = (amount: number) =>
  String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so'm";

export function getCustomer(id: string) {
  return customers.find((customer) => String(customer.id) === id);
}

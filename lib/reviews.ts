export type Review = {
  id: number;
  customer: string;
  email: string;
  atelier: string;
  rating: number;
  comment: string;
  date: string;
  status: "Tasdiqlangan" | "Kutilmoqda" | "Rad etilgan";
};

export const reviews: Review[] = [
  {
    id: 1,
    customer: "Madina Karimova",
    email: "madina@gmail.com",
    atelier: "Elegant Fashion",
    rating: 5,
    comment:
      "Juda sifatli va chiroyli tikilgan. Buyurtmam o'z vaqtida yetib keldi. Xizmatdan juda mamnunman!",
    date: "20.11.2026",
    status: "Tasdiqlangan",
  },
  {
    id: 2,
    customer: "Shahnoza Aliyeva",
    email: "shahnoza@gmail.com",
    atelier: "Style Studio",
    rating: 4,
    comment:
      "Tikuv sifati yaxshi, mato ham sifatli. Faqat yetkazib berish biroz kechikdi.",
    date: "19.11.2026",
    status: "Tasdiqlangan",
  },
  {
    id: 3,
    customer: "Dilnoza Rasulova",
    email: "dilnoza@gmail.com",
    atelier: "Moda House",
    rating: 5,
    comment:
      "Ajoyib xizmat! Ko'ylagim aynan o'lchamimga mos qilib tikildi.",
    date: "18.11.2026",
    status: "Kutilmoqda",
  },
  {
    id: 4,
    customer: "Malika Sobirova",
    email: "malika@gmail.com",
    atelier: "Elegant Fashion",
    rating: 3,
    comment:
      "Umuman olganda yaxshi, lekin ayrim joylariga ko'proq e'tibor berish kerak.",
    date: "17.11.2026",
    status: "Kutilmoqda",
  },
  {
    id: 5,
    customer: "Sevara Tursunova",
    email: "sevara@gmail.com",
    atelier: "Sewing Art",
    rating: 5,
    comment: "Juda mamnunman. Tikuvchi barcha istaklarimni inobatga oldi.",
    date: "15.11.2026",
    status: "Tasdiqlangan",
  },
  {
    id: 6,
    customer: "Zarina Ismoilova",
    email: "zarina@gmail.com",
    atelier: "Style Studio",
    rating: 2,
    comment: "Buyurtma kutganimdek bo'lmadi. O'lchamda kichik farq bor edi.",
    date: "13.11.2026",
    status: "Rad etilgan",
  },
];

export const reviewStatusStyles: Record<Review["status"], string> = {
  Tasdiqlangan: "bg-[#e9f5ed] text-[#287343]",
  Kutilmoqda: "bg-[#fff3dc] text-[#a56b16]",
  "Rad etilgan": "bg-[#fbeaec] text-[#9b3548]",
};

export function getReview(id: string) {
  return reviews.find((review) => String(review.id) === id);
}

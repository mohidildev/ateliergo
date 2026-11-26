"use client";

import type { ReactNode } from "react";
import { useParams } from "next/navigation";
import { CalendarDays, Star, Store, UserRound } from "lucide-react";
import DetailPage from "@/components/ui/DetailPage";
import { reviewStatusStyles, type Review } from "@/lib/reviews";
import { useAdmin } from "@/components/store/AdminStore";

export default function ReviewDetailPage() {
  const params = useParams<{ id: string }>();
  const { reviews, setReviewStatus } = useAdmin();
  const review = reviews.find((item) => String(item.id) === params.id);

  if (!review) {
    return (
      <DetailPage
        backHref="/sharhlar"
        backLabel="Sharhlar"
        eyebrow="Sharh"
        title="Topilmadi"
        description="Bu sharh ro'yxatda yo'q."
      >
        <p className="text-sm text-[#635d58]">Ro'yxatga qayting.</p>
      </DetailPage>
    );
  }

  return (
    <DetailPage
      backHref="/sharhlar"
      backLabel="Sharhlar"
      eyebrow="Sharh tafsilotlari"
      title={review.customer}
      description={review.email}
      badge={
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${reviewStatusStyles[review.status]}`}
        >
          {review.status}
        </span>
      }
    >
      <div className="flex gap-1 text-[#d9a441]">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            size={20}
            fill={index < review.rating ? "currentColor" : "none"}
          />
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <Field icon={<UserRound size={18} />} label="Mijoz" value={review.customer} />
        <Field icon={<Store size={18} />} label="Atelye" value={review.atelier} />
        <Field icon={<CalendarDays size={18} />} label="Sana" value={review.date} />
      </div>

      <p className="rounded-2xl bg-[#fff8f8] p-5 text-sm leading-7 text-[#635d58]">
        {review.comment}
      </p>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => setReviewStatus(review.id, "Tasdiqlangan")}
          className="rounded-full bg-[#e9f5ed] px-4 py-2.5 text-sm font-semibold text-[#287343]"
        >
          Tasdiqlash
        </button>
        <button
          type="button"
          onClick={() => setReviewStatus(review.id, "Rad etilgan")}
          className="rounded-full bg-[#fbeaec] px-4 py-2.5 text-sm font-semibold text-[#9b3548]"
        >
          Rad etish
        </button>
        <button
          type="button"
          onClick={() => setReviewStatus(review.id, "Kutilmoqda" satisfies Review["status"])}
          className="rounded-full bg-[#fff3dc] px-4 py-2.5 text-sm font-semibold text-[#a56b16]"
        >
          Kutishga qaytarish
        </button>
      </div>
    </DetailPage>
  );
}

function Field({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-[#efdfe1] p-4">
      <div className="rounded-xl bg-[#fbeaec] p-2 text-[#4c0315]">{icon}</div>
      <div>
        <p className="text-xs text-[#8b7478]">{label}</p>
        <p className="mt-0.5 text-sm font-semibold text-[#22191b]">{value}</p>
      </div>
    </div>
  );
}

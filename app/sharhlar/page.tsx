
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  Star,
  MessageSquare,
  TrendingUp,
  ThumbsUp,
  Eye,
  Trash2,
  CalendarDays,
  Store,
  Filter,
} from "lucide-react";
import { reviewStatusStyles as statusStyles, type Review } from "@/lib/reviews";
import { useAdmin } from "@/components/store/AdminStore";
export default function ReviewsPage() {
  const router = useRouter();
  const { reviews, setReviewStatus, removeReview } = useAdmin();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Barchasi");

  const filteredReviews = useMemo(() => {
    return reviews.filter((review) => {
      const text = `${review.customer} ${review.atelier} ${review.comment}`.toLowerCase();
      const matchesSearch = text.includes(search.toLowerCase());
      const matchesStatus =
        filter === "Barchasi" || review.status === filter;

      return matchesSearch && matchesStatus;
    });
  }, [reviews, search, filter]);

  const average =
    reviews.length > 0
      ? reviews.reduce((sum, review) => sum + review.rating, 0) /
        reviews.length
      : 0;

  const approved = reviews.filter(
    (review) => review.status === "Tasdiqlangan"
  ).length;

  const pending = reviews.filter(
    (review) => review.status === "Kutilmoqda"
  ).length;

  const updateStatus = (id: number, status: Review["status"]) => {
    setReviewStatus(id, status);
  };

  const deleteReview = (id: number) => {
    if (window.confirm("Ushbu sharhni o'chirmoqchimisiz?")) {
      removeReview(id);
    }
  };

  return (
    <div className="text-[#22191b]">
      <div className="mx-auto max-w-[1500px] space-y-7">
        {/* Header */}
        <div>
          <p className="mb-2 text-sm text-[#8c777b]">
            Boshqaruv paneli / Sharhlar
          </p>
          <h1 className="text-3xl font-bold tracking-tight">
            Sharhlar va baholashlar
          </h1>
          <p className="mt-2 text-sm text-[#8c777b]">
            Mijozlar fikrlarini ko'rish va boshqarish
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Jami sharhlar"
            value={reviews.length.toString()}
            subtitle="Barcha mijozlar fikrlari"
            icon={<MessageSquare size={21} />}
          />
          <StatCard
            title="O'rtacha reyting"
            value={average.toFixed(1)}
            subtitle="5 ballik tizimda"
            icon={<Star size={21} />}
          />
          <StatCard
            title="Tasdiqlangan"
            value={approved.toString()}
            subtitle="Saytda ko'rsatiladigan sharhlar"
            icon={<ThumbsUp size={21} />}
          />
          <StatCard
            title="Kutilmoqda"
            value={pending.toString()}
            subtitle="Tekshirish kerak bo'lgan sharhlar"
            icon={<TrendingUp size={21} />}
          />
        </div>

        {/* Rating overview */}
        <section className="rounded-2xl border border-[#f0dfe2] bg-white p-6 shadow-sm">
          <div className="grid gap-8 md:grid-cols-[240px_1fr] md:items-center">
            <div className="text-center md:border-r md:border-[#f3e7e9] md:pr-8">
              <p className="text-sm text-[#8c777b]">Umumiy reyting</p>
              <h2 className="mt-2 text-5xl font-bold text-[#4c0315]">
                {average.toFixed(1)}
              </h2>
              <div className="mt-3 flex justify-center gap-1 text-[#d9a441]">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    size={20}
                    fill={index < Math.round(average) ? "currentColor" : "none"}
                  />
                ))}
              </div>
              <p className="mt-2 text-xs text-[#a18d91]">
                {reviews.length} ta sharh asosida
              </p>
            </div>

            <div className="space-y-3">
              {[5, 4, 3, 2, 1].map((rating) => {
                const count = reviews.filter(
                  (review) => review.rating === rating
                ).length;
                const percentage =
                  reviews.length > 0 ? (count / reviews.length) * 100 : 0;

                return (
                  <div
                    key={rating}
                    className="flex items-center gap-3 text-sm"
                  >
                    <span className="w-12 shrink-0 text-[#635d58]">
                      {rating} yulduz
                    </span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#f5e9eb]">
                      <div
                        className="h-full rounded-full bg-[#d9a441]"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <span className="w-8 text-right text-xs text-[#8c777b]">
                      {count}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Reviews list */}
        <section className="overflow-hidden rounded-2xl border border-[#f0dfe2] bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-[#f3e7e9] p-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-lg font-bold">Barcha sharhlar</h2>
              <p className="mt-1 text-sm text-[#8c777b]">
                Mijozlar tomonidan qoldirilgan fikrlar
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#a58e93]"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Sharhlarni qidirish..."
                  className="w-full rounded-xl border border-[#efdee1] bg-[#fffafa] py-3 pl-10 pr-4 text-sm outline-none focus:border-[#6a1b29] sm:w-64"
                />
              </div>

              <div className="relative">
                <Filter
                  size={16}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#8c777b]"
                />
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="w-full appearance-none rounded-xl border border-[#efdee1] bg-[#fffafa] py-3 pl-9 pr-8 text-sm outline-none focus:border-[#6a1b29] sm:w-44"
                >
                  <option>Barchasi</option>
                  <option>Tasdiqlangan</option>
                  <option>Kutilmoqda</option>
                  <option>Rad etilgan</option>
                </select>
              </div>
            </div>
          </div>

          <div className="divide-y divide-[#f5e9eb]">
            {filteredReviews.map((review) => (
              <div
                key={review.id}
                onClick={() => router.push(`/sharhlar/${review.id}`)}
                className="cursor-pointer p-5 transition hover:bg-[#fffafa] sm:p-6"
              >
                <div className="flex flex-col justify-between gap-4 lg:flex-row">
                  <div className="flex min-w-0 gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f5e4e7] font-bold text-[#6a1b29]">
                      {review.customer
                        .split(" ")
                        .map((part) => part[0])
                        .join("")}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-bold">{review.customer}</h3>
                        <span
                          className={`rounded-full px-3 py-1 text-[11px] font-semibold ${statusStyles[review.status]}`}
                        >
                          {review.status}
                        </span>
                      </div>

                      <p className="mt-1 text-xs text-[#9b858a]">
                        {review.email}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-[#8c777b]">
                        <span className="flex items-center gap-1">
                          <Store size={14} />
                          {review.atelier}
                        </span>
                        <span className="flex items-center gap-1">
                          <CalendarDays size={14} />
                          {review.date}
                        </span>
                      </div>

                      <div className="mt-3 flex gap-1 text-[#d9a441]">
                        {Array.from({ length: 5 }).map((_, index) => (
                          <Star
                            key={index}
                            size={16}
                            fill={
                              index < review.rating ? "currentColor" : "none"
                            }
                          />
                        ))}
                      </div>

                      <p className="mt-3 max-w-3xl text-sm leading-6 text-[#635d58]">
                        {review.comment}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2 lg:justify-end">
                    <Link
                      href={`/sharhlar/${review.id}`}
                      onClick={(e) => e.stopPropagation()}
                      title="Batafsil"
                      className="rounded-lg border border-[#efdee1] p-2.5 text-[#6a1b29] hover:bg-[#fbeaec]"
                    >
                      <Eye size={17} />
                    </Link>

                    {review.status === "Kutilmoqda" && (
                      <>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            updateStatus(review.id, "Tasdiqlangan");
                          }}
                          className="rounded-lg bg-[#e9f5ed] px-3 py-2.5 text-xs font-semibold text-[#287343] hover:bg-[#d9eddf]"
                        >
                          Tasdiqlash
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            updateStatus(review.id, "Rad etilgan");
                          }}
                          className="rounded-lg bg-[#fbeaec] px-3 py-2.5 text-xs font-semibold text-[#9b3548] hover:bg-[#f5dce1]"
                        >
                          Rad etish
                        </button>
                      </>
                    )}

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteReview(review.id);
                      }}
                      title="O'chirish"
                      className="rounded-lg p-2.5 text-[#a64a5c] hover:bg-[#fbeaec]"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {filteredReviews.length === 0 && (
              <div className="px-6 py-16 text-center text-sm text-[#9b858a]">
                Sharhlar topilmadi
              </div>
            )}
          </div>

          <div className="border-t border-[#f3e7e9] px-5 py-4 text-sm text-[#8c777b]">
            Jami {filteredReviews.length} ta sharh
          </div>
        </section>
      </div>

    </div>
  );
}

function StatCard({
  title,
  value,
  subtitle,
  icon,
}: {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-[#f0dfe2] bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <p className="text-sm font-medium text-[#8c777b]">{title}</p>
        <div className="rounded-xl bg-[#fbeaec] p-3 text-[#6a1b29]">
          {icon}
        </div>
      </div>
      <h3 className="text-3xl font-bold">{value}</h3>
      <p className="mt-2 text-xs text-[#a18d91]">{subtitle}</p>
    </div>
  );
}

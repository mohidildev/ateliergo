"use client";

import type { ReactNode } from "react";
import { useParams } from "next/navigation";
import { CalendarDays, Phone, Scissors, Store, UserRound } from "lucide-react";
import DetailPage from "@/components/ui/DetailPage";
import { formatMoney, orderStatusStyles, type OrderStatus } from "@/lib/orders";
import { useAdmin } from "@/components/store/AdminStore";

const statuses = Object.keys(orderStatusStyles) as OrderStatus[];

export default function OrderDetailPage() {
  const params = useParams<{ id: string }>();
  const { orders, setOrderStatus } = useAdmin();
  const order = orders.find((item) => item.id === decodeURIComponent(params.id));

  if (!order) {
    return (
      <DetailPage
        backHref="/buyurtmalar"
        backLabel="Buyurtmalar"
        eyebrow="Buyurtma"
        title="Topilmadi"
        description="Bu buyurtma ro'yxatda yo'q."
      >
        <p className="text-sm text-[#635d58]">Ro'yxatga qayting.</p>
      </DetailPage>
    );
  }

  return (
    <DetailPage
      backHref="/buyurtmalar"
      backLabel="Buyurtmalar"
      eyebrow="Buyurtma tafsilotlari"
      title={`#${order.id}`}
      description={order.product}
      badge={
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${orderStatusStyles[order.status]}`}
        >
          {order.status}
        </span>
      }
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <Field icon={<UserRound size={18} />} label="Mijoz" value={order.customer} />
        <Field icon={<Phone size={18} />} label="Telefon" value={order.phone} />
        <Field icon={<Store size={18} />} label="Atelye" value={order.atelier} />
        <Field icon={<Scissors size={18} />} label="Usta" value={order.master} />
        <Field icon={<CalendarDays size={18} />} label="Sana" value={order.date} />
        <Field label="Kategoriya" value={order.category} />
      </div>

      <div>
        <p className="mb-3 text-sm font-semibold text-[#22191b]">Holatni o'zgartirish</p>
        <div className="flex flex-wrap gap-2">
          {statuses.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setOrderStatus(order.id, status)}
              className={`rounded-full px-3 py-2 text-xs font-semibold ${
                order.status === status
                  ? "bg-[#4c0315] text-white"
                  : orderStatusStyles[status]
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl bg-[#fff0f2] p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#8b7478]">
          Buyurtma summasi
        </p>
        <p className="mt-2 text-3xl font-bold text-[#4c0315]">
          {formatMoney(order.amount)}
        </p>
      </div>
    </DetailPage>
  );
}

function Field({
  icon,
  label,
  value,
}: {
  icon?: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-[#efdfe1] p-4">
      {icon ? (
        <div className="rounded-xl bg-[#fbeaec] p-2 text-[#4c0315]">{icon}</div>
      ) : null}
      <div>
        <p className="text-xs text-[#8b7478]">{label}</p>
        <p className="mt-0.5 text-sm font-semibold text-[#22191b]">{value}</p>
      </div>
    </div>
  );
}

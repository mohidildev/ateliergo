"use client";

import type { ReactNode } from "react";
import { useParams } from "next/navigation";
import { ShoppingBag, Store } from "lucide-react";
import DetailPage from "@/components/ui/DetailPage";
import { useAdmin } from "@/components/store/AdminStore";

export default function CategoryDetailPage() {
  const params = useParams<{ id: string }>();
  const { categories } = useAdmin();
  const category = categories.find((item) => String(item.id) === params.id);

  if (!category) {
    return (
      <DetailPage
        backHref="/kategoriyalar"
        backLabel="Kategoriyalar"
        eyebrow="Kategoriya"
        title="Topilmadi"
        description="Bu kategoriya ro'yxatda yo'q."
      >
        <p className="text-sm text-[#635d58]">Ro'yxatga qayting.</p>
      </DetailPage>
    );
  }

  return (
    <DetailPage
      backHref="/kategoriyalar"
      backLabel="Kategoriyalar"
      eyebrow="Kategoriya ma'lumotlari"
      title={category.name}
      description={category.description}
      badge={
        <span className="rounded-full bg-[#ffdadb] px-3 py-1 text-xs font-semibold text-[#4c0315]">
          Faol
        </span>
      }
    >
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#fbeaec] text-3xl">
          {category.icon}
        </div>
        <p className="text-sm leading-6 text-[#635d58]">{category.description}</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Field
          icon={<Store size={18} />}
          label="Biriktirilgan atelyelar"
          value={`${category.ateliers} ta`}
        />
        <Field
          icon={<ShoppingBag size={18} />}
          label="Buyurtmalar"
          value={`${category.orders} ta`}
        />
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


"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Plus, Search, Tags, Store, ShoppingBag, Star,
  TrendingUp, CheckCircle, Pencil, Trash2, X,
  Table, Grid2X2
} from "lucide-react";
import type { Category } from "@/lib/categories";
import { useAdmin } from "@/components/store/AdminStore";

export default function CategoriesPage() {
  const router = useRouter();
  const { categories, addCategory, updateCategory, removeCategory } = useAdmin();
  const [search, setSearch] = useState("");
  const [view, setView] = useState<"table" | "cards">("table");
  const [modal, setModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [form, setForm] = useState({
    name: "",
    description: "",
  });

  const filteredCategories = useMemo(
    () =>
      categories.filter((category) =>
        `${category.name} ${category.description}`
          .toLowerCase()
          .includes(search.toLowerCase())
      ),
    [categories, search]
  );

  const totalOrders = categories.reduce(
    (sum, category) => sum + category.orders,
    0
  );

  const totalAteliers = categories.reduce(
    (sum, category) => sum + category.ateliers,
    0
  );

  function openAddModal() {
    setEditingId(null);
    setForm({ name: "", description: "" });
    setModal(true);
  }

  function openEditModal(category: Category) {
    setEditingId(category.id);
    setForm({
      name: category.name,
      description: category.description,
    });
    setModal(true);
  }

  function saveCategory(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (editingId !== null) {
      updateCategory(editingId, form);
    } else {
      addCategory(form);
    }

    setModal(false);
    setForm({ name: "", description: "" });
  }

  function deleteCategory(id: number) {
    const confirmed = window.confirm(
      "Ushbu kategoriyani o'chirmoqchimisiz?"
    );

    if (confirmed) {
      removeCategory(id);
    }
  }

  return (
    <div className="space-y-7">

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#8b7478]">
            <span className="text-[#6a1b29]">Boshqaruv</span>
            <span>/</span>
            <span>Katalog</span>
          </div>

          <h1 className="text-2xl font-bold text-[#22191b]">
            Kategoriyalar boshqaruvi
          </h1>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 rounded-lg bg-[#6a1b29] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#4c0315]"
        >
          <Plus size={19} />
          Yangi kategoriya
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            title: "Jami kategoriyalar",
            value: categories.length,
            icon: Tags,
            color: "bg-[#ffdadb]",
            badge: "Barchasi faol",
          },
          {
            title: "Faol atelyelar",
            value: totalAteliers,
            icon: Store,
            color: "bg-[#eae1da]",
            badge: "+4 bu oy",
          },
          {
            title: "Jami buyurtmalar",
            value: totalOrders.toLocaleString("en-US"),
            icon: ShoppingBag,
            color: "bg-[#f5e4e7]",
            badge: "+18.4%",
          },
          {
            title: "O'rtacha reyting",
            value: "4.8",
            icon: Star,
            color: "bg-[#ffdadb]",
            badge: "5.0 dan",
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-[#efdfe1] bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <div className="mb-5 flex items-center justify-between">
                <p className="text-sm font-medium text-[#8b7478]">
                  {item.title}
                </p>

                <div className={`flex h-11 w-11 items-center justify-center rounded-lg ${item.color} text-[#4c0315]`}>
                  <Icon size={21} />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold text-[#22191b]">
                  {item.value}
                </h2>

                <span className="flex items-center gap-1 rounded-full bg-[#fbeaec] px-2.5 py-1 text-xs font-semibold text-[#6a1b29]">
                  <TrendingUp size={13} />
                  {item.badge}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Categories */}
      <div className="rounded-xl border border-[#efdfe1] bg-white p-6 shadow-sm">

        <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h2 className="text-lg font-bold text-[#22191b]">
              Barcha kategoriyalar
            </h2>
            <p className="mt-1 text-sm text-[#8b7478]">
              Xizmat turlari, biriktirilgan atelyelar va buyurtmalar statistikasi
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:flex-none">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8b7478]"
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Kategoriya qidirish..."
                className="h-10 w-full rounded-lg bg-[#fff0f2] pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-[#6a1b29]/20 sm:w-60"
              />
            </div>

            <div className="flex rounded-lg bg-[#f5e4e7] p-1">
              <button
                onClick={() => setView("table")}
                className={`flex items-center gap-2 rounded-md px-3 py-2 text-sm ${
                  view === "table"
                    ? "bg-white font-semibold text-[#4c0315] shadow-sm"
                    : "text-[#635d58]"
                }`}
              >
                <Table size={17} />
                Jadval
              </button>

              <button
                onClick={() => setView("cards")}
                className={`flex items-center gap-2 rounded-md px-3 py-2 text-sm ${
                  view === "cards"
                    ? "bg-white font-semibold text-[#4c0315] shadow-sm"
                    : "text-[#635d58]"
                }`}
              >
                <Grid2X2 size={17} />
                Kartochkalar
              </button>
            </div>
          </div>
        </div>

        {/* Table */}
        {view === "table" && (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left">
              <thead>
                <tr className="bg-[#fff0f2] text-xs uppercase tracking-wide text-[#8b7478]">
                  <th className="rounded-l-lg px-4 py-4">Kategoriya</th>
                  <th className="px-4 py-4">Biriktirilgan atelyelar</th>
                  <th className="px-4 py-4">Buyurtmalar soni</th>
                  <th className="px-4 py-4">Holati</th>
                  <th className="rounded-r-lg px-4 py-4 text-right">Amallar</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#f5e4e7]">
                {filteredCategories.map((category) => (
                  <tr
                    key={category.id}
                    onClick={() => router.push(`/kategoriyalar/${category.id}`)}
                    className="cursor-pointer transition hover:bg-[#fff8f8]"
                  >
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#fbeaec] text-xl">
                          {category.icon}
                        </div>

                        <div>
                          <p className="text-sm font-semibold text-[#22191b]">
                            {category.name}
                          </p>
                          <p className="mt-1 text-xs text-[#8b7478]">
                            {category.description}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-4 text-sm text-[#22191b]">
                      <b>{category.ateliers}</b> ta atelye
                    </td>

                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <b className="text-sm text-[#22191b]">
                          {category.orders}
                        </b>
                        <div className="h-1.5 w-16 overflow-hidden rounded-full bg-[#efdfe1]">
                          <div
                            className="h-full rounded-full bg-[#6a1b29]"
                            style={{
                              width: `${Math.min(
                                (category.orders / 350) * 100,
                                100
                              )}%`,
                            }}
                          />
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-4">
                      <span className="inline-flex items-center gap-2 rounded-full bg-[#ffdadb] px-3 py-1.5 text-xs font-semibold text-[#4c0315]">
                        <CheckCircle size={13} />
                        Faol
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <div className="flex justify-end gap-1">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            openEditModal(category);
                          }}
                          title="Tahrirlash"
                          className="rounded-lg p-2 text-[#635d58] transition hover:bg-[#eae1da] hover:text-[#4c0315]"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteCategory(category.id);
                          }}
                          title="O'chirish"
                          className="rounded-lg p-2 text-[#635d58] transition hover:bg-[#ffdad6] hover:text-red-700"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Cards */}
        {view === "cards" && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredCategories.map((category) => (
              <div
                key={category.id}
                onClick={() => router.push(`/kategoriyalar/${category.id}`)}
                className="cursor-pointer rounded-xl bg-[#fff0f2] p-5 transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mb-4 flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#ffdadb] text-2xl">
                    {category.icon}
                  </div>

                  <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#4c0315]">
                    Faol
                  </span>
                </div>

                <h3 className="font-semibold text-[#22191b]">
                  {category.name}
                </h3>

                <p className="mt-2 min-h-10 text-sm text-[#8b7478]">
                  {category.description}
                </p>

                <p className="mt-3 text-xs text-[#635d58]">
                  {category.ateliers} ta atelye • {category.orders} buyurtma
                </p>

                <div className="mt-5 flex justify-end gap-2 border-t border-[#efdfe1] pt-3">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      openEditModal(category);
                    }}
                    className="rounded-lg bg-white px-3 py-2 text-xs font-semibold text-[#4c0315]"
                  >
                    Tahrirlash
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteCategory(category.id);
                    }}
                    className="rounded-lg p-2 text-red-700 hover:bg-[#ffdad6]"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {filteredCategories.length === 0 && (
          <div className="py-14 text-center">
            <Tags size={36} className="mx-auto text-[#c9aeb3]" />
            <p className="mt-3 font-semibold text-[#4c0315]">
              Kategoriya topilmadi
            </p>
            <p className="mt-1 text-sm text-[#8b7478]">
              Boshqa nom bilan qidirib ko'ring.
            </p>
          </div>
        )}
      </div>

      {/* Add / Edit Modal */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#22191b]/40 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#22191b]">
                {editingId !== null
                  ? "Kategoriyani tahrirlash"
                  : "Yangi kategoriya qo'shish"}
              </h3>

              <button
                onClick={() => setModal(false)}
                className="rounded-lg p-2 text-[#8b7478] hover:bg-[#f5e4e7]"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={saveCategory} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#635d58]">
                  Kategoriya nomi
                </label>

                <input
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="Masalan: Milliy liboslar"
                  className="h-11 w-full rounded-lg bg-[#fff0f2] px-4 text-sm outline-none focus:ring-2 focus:ring-[#6a1b29]/20"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#635d58]">
                  Qisqacha tavsif
                </label>

                <input
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  placeholder="Xizmat haqida qisqacha ma'lumot"
                  className="h-11 w-full rounded-lg bg-[#fff0f2] px-4 text-sm outline-none focus:ring-2 focus:ring-[#6a1b29]/20"
                />
              </div>

              <div className="flex justify-end gap-3 border-t border-[#efdfe1] pt-5">
                <button
                  type="button"
                  onClick={() => setModal(false)}
                  className="rounded-lg bg-[#f5e4e7] px-4 py-2.5 text-sm font-semibold text-[#4c0315]"
                >
                  Bekor qilish
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-[#6a1b29] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#4c0315]"
                >
                  Saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

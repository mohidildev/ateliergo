
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ShoppingBag, Clock, CheckCircle, Package, TrendingUp,
  Search, CalendarDays, Download, Plus, Eye, Pencil, Trash2,
  X, Filter, ChevronLeft, ChevronRight, Scissors
} from "lucide-react";

import { useAdmin } from "@/components/store/AdminStore";
import { orderStatusStyles as statusStyles, type OrderStatus } from "@/lib/orders";
import {
  datePeriodLabels,
  isInDatePeriod,
  type DatePeriod,
} from "@/lib/date";

const money = (value: number) =>
  String(value).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " UZS";

export default function OrdersPage() {
  const router = useRouter();
  const {
    orders,
    ateliers,
    addOrder,
    updateOrder,
    removeOrder,
    setOrderStatus,
    showToast,
  } = useAdmin();
  const [activeTab, setActiveTab] = useState("Barchasi");
  const [search, setSearch] = useState("");
  const [atelier, setAtelier] = useState("Barchasi");
  const [datePeriod, setDatePeriod] = useState<DatePeriod>("30d");
  const [modal, setModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const [form, setForm] = useState({
    customer: "",
    phone: "",
    atelier: "Zarqaynar Royal Atelier",
    product: "",
    amount: "",
  });

  const periodOrders = useMemo(
    () => orders.filter((order) => isInDatePeriod(order.date, datePeriod)),
    [orders, datePeriod]
  );

  const counts = {
    Barchasi: periodOrders.length,
    Yangi: periodOrders.filter((o) => o.status === "Yangi").length,
    Jarayonda: periodOrders.filter((o) => o.status === "Jarayonda").length,
    Tayyor: periodOrders.filter((o) => o.status === "Tayyor").length,
    Yetkazildi: periodOrders.filter((o) => o.status === "Yetkazildi").length,
    "Bekor qilingan": periodOrders.filter((o) => o.status === "Bekor qilingan")
      .length,
  };

  const unassigned = periodOrders.filter(
    (order) =>
      order.status === "Yangi" &&
      (order.master === "Biriktirilmagan" || !order.master)
  ).length;
  const doneCount = counts.Yetkazildi + counts.Tayyor;
  const loadShare =
    periodOrders.length > 0
      ? Math.round((counts.Jarayonda / periodOrders.length) * 100)
      : 0;

  const atelierLoad = useMemo(() => {
    const active = periodOrders.filter(
      (order) =>
        order.status === "Yangi" ||
        order.status === "Jarayonda" ||
        order.status === "Tayyor"
    );
    const names = Array.from(
      new Set([
        ...ateliers.map((item) => item.name),
        ...active.map((order) => order.atelier),
      ])
    );
    const max = Math.max(...names.map((name) => active.filter((o) => o.atelier === name).length), 1);
    return names
      .map((name) => {
        const count = active.filter((order) => order.atelier === name).length;
        return {
          name,
          orders: count,
          percent: Math.min(100, Math.round((count / max) * 100)),
        };
      })
      .filter((item) => item.orders > 0)
      .sort((a, b) => b.orders - a.orders)
      .slice(0, 5);
  }, [periodOrders, ateliers]);

  const quickTasks = useMemo(() => {
    const tasks: { title: string; description: string; href: string }[] = [];
    periodOrders
      .filter((order) => order.status === "Yangi")
      .slice(0, 2)
      .forEach((order) => {
        tasks.push({
          title: `${order.customer} bilan bog'lanish`,
          description: `${order.product} · yangi buyurtma`,
          href: `/buyurtmalar/${order.id}`,
        });
      });
    periodOrders
      .filter((order) => order.status === "Tayyor")
      .slice(0, 1)
      .forEach((order) => {
        tasks.push({
          title: `${order.customer} buyurtmasi tayyor`,
          description: "Yetkazib berishga tayyorlash",
          href: `/buyurtmalar/${order.id}`,
        });
      });
    ateliers
      .filter((item) => item.status === "pending")
      .slice(0, 1)
      .forEach((item) => {
        tasks.push({
          title: `${item.name} tekshiruvi`,
          description: "Yangi atelye tasdiqlash kutmoqda",
          href: `/atelyelar/${item.id}`,
        });
      });
    return tasks.slice(0, 4);
  }, [periodOrders, ateliers]);

  const filteredOrders = useMemo(() => {
    return periodOrders.filter((order) => {
      const matchesTab =
        activeTab === "Barchasi" || order.status === activeTab;

      const matchesSearch =
        `${order.id} ${order.customer} ${order.phone} ${order.product}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesAtelier =
        atelier === "Barchasi" || order.atelier === atelier;

      return matchesTab && matchesSearch && matchesAtelier;
    });
  }, [periodOrders, activeTab, search, atelier]);

  const totalPages = Math.max(1, Math.ceil(filteredOrders.length / 5));
  const visibleOrders = filteredOrders.slice((page - 1) * 5, page * 5);

  function updateStatus(id: string, status: OrderStatus) {
    setOrderStatus(id, status);
  }

  function createOrder(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const wasEditing = Boolean(editingId);

    if (editingId) {
      updateOrder(editingId, {
        customer: form.customer,
        phone: form.phone,
        atelier: form.atelier,
        product: form.product,
        amount: Number(form.amount),
      });
    } else {
      addOrder({
        customer: form.customer,
        phone: form.phone,
        atelier: form.atelier,
        product: form.product,
        amount: Number(form.amount),
      });
    }
    setForm({
      customer: "",
      phone: "",
      atelier: "Zarqaynar Royal Atelier",
      product: "",
      amount: "",
    });
    setEditingId(null);
    setPage(1);
    setModal(false);
    showToast(wasEditing ? "Buyurtma yangilandi" : "Yangi buyurtma qo'shildi");
  }

  function exportCSV() {
    const rows = [
      ["ID", "Mijoz", "Telefon", "Atelye", "Mahsulot", "Summa", "Holat"],
      ...filteredOrders.map((o) => [
        o.id, o.customer, o.phone, o.atelier, o.product,
        String(o.amount), o.status,
      ]),
    ];

    const csv = rows.map((row) => row.join(",")).join("\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "ateliergo-buyurtmalar.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-8">

      {/* Sarlavha */}
      <div className="flex flex-col justify-between gap-4 pt-2 lg:flex-row lg:items-end">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <span className="rounded-full bg-[#ffdadb] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#4c0315]">
              Atelier Operations
            </span>
            <span className="text-xs text-[#8b7478]">ID: ORD-REG-2025</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-[#4c0315]">
            Buyurtmalar boshqaruvi
          </h1>

          <p className="mt-2 max-w-2xl text-sm text-[#8b7478]">
            Barcha tikuv va kiyim ta'mirlash buyurtmalari, ustaxonalar yuklamasi va hisob-kitoblar ro'yxati.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm text-[#635d58] shadow-sm">
            <CalendarDays size={17} className="text-[#4c0315]" />
            <select
              value={datePeriod}
              onChange={(event) => {
                setDatePeriod(event.target.value as DatePeriod);
                setPage(1);
              }}
              className="bg-transparent text-sm font-medium text-[#4c0315] outline-none"
            >
              {(Object.keys(datePeriodLabels) as DatePeriod[]).map((key) => (
                <option key={key} value={key}>
                  {datePeriodLabels[key]}
                </option>
              ))}
            </select>
          </label>

          <button
            onClick={exportCSV}
            className="flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-[#4c0315] shadow-sm hover:bg-[#fbeaec]"
          >
            <Download size={17} /> Excel / CSV
          </button>

          <button
            onClick={() => {
              setEditingId(null);
              setForm({
                customer: "",
                phone: "",
                atelier: "Zarqaynar Royal Atelier",
                product: "",
                amount: "",
              });
              setModal(true);
            }}
            className="flex items-center gap-2 rounded-lg bg-[#4c0315] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#6a1b29]"
          >
            <Plus size={19} /> Yangi buyurtma
          </button>
        </div>
      </div>

      {/* Statistikalar */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            title: "Jami buyurtmalar",
            value: String(counts.Barchasi),
            note: datePeriodLabels[datePeriod],
            icon: Package,
          },
          {
            title: "Jarayonda (Tikilmoqda)",
            value: String(counts.Jarayonda),
            note: `Ustaxonalar yuklamasi ${loadShare}%`,
            icon: Clock,
          },
          {
            title: "Yangi tushgan",
            value: String(counts.Yangi),
            note: `${unassigned} ta ustaga biriktirilmagan`,
            icon: ShoppingBag,
          },
          {
            title: "Bajarilgan",
            value: String(doneCount),
            note: `${counts.Tayyor} tayyor · ${counts.Yetkazildi} yetkazildi`,
            icon: CheckCircle,
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-[#635d58]">{item.title}</p>
                  <h2 className="mt-2 text-3xl font-bold text-[#22191b]">
                    {item.value}
                    <span className="ml-2 text-sm font-normal text-[#8b7478]">ta</span>
                  </h2>
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#fbeaec] text-[#4c0315]">
                  <Icon size={22} />
                </div>
              </div>

              <div className="mt-5 flex items-center gap-2 text-xs font-semibold text-[#4c0315]">
                <TrendingUp size={15} />
                {item.note}
              </div>
            </div>
          );
        })}
      </div>

      {/* Filterlar */}
      <div className="space-y-4 rounded-xl bg-white p-4 shadow-sm">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {Object.entries(counts).map(([name, count]) => (
            <button
              key={name}
              onClick={() => {
                setActiveTab(name);
                setPage(1);
              }}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition ${
                activeTab === name
                  ? "bg-[#4c0315] text-white shadow-sm"
                  : "bg-[#f5e4e7] text-[#635d58] hover:bg-[#efdfe1]"
              }`}
            >
              {name}
              <span className="ml-2 opacity-75">{count}</span>
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-3 md:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8b7478]"
            />
            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Buyurtma ID, mijoz ismi yoki telefon..."
              className="h-10 w-full rounded-lg bg-[#fff0f2] pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-[#6a1b29]/20"
            />
          </div>

          <div className="relative">
            <Filter size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8b7478]" />
            <select
              value={atelier}
              onChange={(e) => {
                setAtelier(e.target.value);
                setPage(1);
              }}
              className="h-10 w-full appearance-none rounded-lg bg-[#fff0f2] pl-9 pr-8 text-sm outline-none md:w-64"
            >
              <option value="Barchasi">Barcha filiallar va atelyelar</option>
              {[...new Set(orders.map((o) => o.atelier))].map((name) => (
                <option key={name} value={name}>{name}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Buyurtmalar jadvali */}
      <div className="overflow-hidden rounded-xl bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 bg-[#fff0f2] px-6 py-4">
          <div>
            <h2 className="font-bold text-[#4c0315]">Barcha buyurtmalar</h2>
            <p className="mt-1 text-xs text-[#8b7478]">
              Ko'rsatilmoqda: {visibleOrders.length} ta / {filteredOrders.length} ta natijadan
            </p>
          </div>

          <span className="text-xs text-[#635d58]">
            Jami: {filteredOrders.length} ta
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-left">
            <thead className="bg-[#fff8f8] text-xs uppercase tracking-wide text-[#8b7478]">
              <tr>
                <th className="px-5 py-4">Buyurtma ID</th>
                <th className="px-4 py-4">Mijoz</th>
                <th className="px-4 py-4">Atelye / Usta</th>
                <th className="px-4 py-4">Mahsulot</th>
                <th className="px-4 py-4">Sana</th>
                <th className="px-4 py-4">Summa</th>
                <th className="px-4 py-4">Holati</th>
                <th className="px-4 py-4 text-right">Amallar</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#f5e4e7]">
              {visibleOrders.map((order) => (
                <tr
                  key={order.id}
                  onClick={() => router.push(`/buyurtmalar/${order.id}`)}
                  className="cursor-pointer transition hover:bg-[#fff8f8]"
                >
                  <td className="px-5 py-4">
                    <span className="font-semibold text-[#4c0315]">#{order.id}</span>
                    <p className="mt-1 text-xs text-[#8b7478]">Kiyim tikish</p>
                  </td>

                  <td className="px-4 py-4">
                    <p className="text-sm font-semibold text-[#22191b]">{order.customer}</p>
                    <p className="mt-1 text-xs text-[#8b7478]">{order.phone}</p>
                  </td>

                  <td className="px-4 py-4">
                    <p className="text-sm font-semibold text-[#22191b]">{order.atelier}</p>
                    <p className="mt-1 text-xs text-[#8b7478]">{order.master}</p>
                  </td>

                  <td className="px-4 py-4">
                    <p className="text-sm font-semibold text-[#22191b]">{order.product}</p>
                    <span className="mt-1 inline-block rounded-full bg-[#f5e4e7] px-2 py-1 text-xs text-[#635d58]">
                      {order.category}
                    </span>
                  </td>

                  <td className="px-4 py-4 text-sm text-[#635d58]">{order.date}</td>

                  <td className="px-4 py-4">
                    <p className="whitespace-nowrap text-sm font-bold text-[#22191b]">
                      {money(order.amount)}
                    </p>
                  </td>

                  <td className="px-4 py-4">
                    <span className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[order.status]}`}>
                      {order.status}
                    </span>
                  </td>

                  <td className="px-4 py-4">
                    <div className="flex justify-end gap-1">
                      <Link
                        href={`/buyurtmalar/${order.id}`}
                        onClick={(e) => e.stopPropagation()}
                        title="Batafsil"
                        className="rounded-lg p-2 text-[#635d58] hover:bg-[#f5e4e7] hover:text-[#4c0315]"
                      >
                        <Eye size={17} />
                      </Link>
                      <button
                        type="button"
                        title="Tahrirlash"
                        onClick={(e) => {
                          e.stopPropagation();
                          setEditingId(order.id);
                          setForm({
                            customer: order.customer,
                            phone: order.phone,
                            atelier: order.atelier,
                            product: order.product,
                            amount: String(order.amount),
                          });
                          setModal(true);
                        }}
                        className="rounded-lg p-2 text-[#635d58] hover:bg-[#f5e4e7] hover:text-[#4c0315]"
                      >
                        <Pencil size={17} />
                      </button>
                      <button
                        type="button"
                        title="O'chirish"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (window.confirm("Buyurtmani o'chirmoqchimisiz?")) {
                            removeOrder(order.id);
                            showToast("Buyurtma o'chirildi");
                          }
                        }}
                        className="rounded-lg p-2 text-red-700 hover:bg-red-50"
                      >
                        <Trash2 size={17} />
                      </button>

                      <select
                        aria-label="Buyurtma holatini o'zgartirish"
                        value={order.status}
                        onClick={(e) => e.stopPropagation()}
                        onChange={(e) => updateStatus(order.id, e.target.value as OrderStatus)}
                        className="max-w-28 rounded-lg bg-[#f5e4e7] px-2 text-xs text-[#4c0315] outline-none"
                      >
                        {Object.keys(statusStyles).map((status) => (
                          <option key={status} value={status}>{status}</option>
                        ))}
                      </select>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredOrders.length === 0 && (
          <div className="py-14 text-center">
            <ShoppingBag size={35} className="mx-auto text-[#c9aeb3]" />
            <p className="mt-3 font-semibold text-[#4c0315]">Buyurtma topilmadi</p>
            <p className="mt-1 text-sm text-[#8b7478]">Qidiruv yoki filtrni o'zgartiring.</p>
          </div>
        )}

        {/* Pagination */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-[#fff0f2] px-6 py-4">
          <p className="text-xs text-[#635d58]">
            {filteredOrders.length > 0
              ? `${(page - 1) * 5 + 1} - ${Math.min(page * 5, filteredOrders.length)} / ${filteredOrders.length} ta`
              : "0 ta natija"}
          </p>

          <div className="flex items-center gap-2">
            <button
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
              className="rounded-lg bg-white p-2 text-[#4c0315] disabled:opacity-40"
            >
              <ChevronLeft size={18} />
            </button>

            <span className="rounded-lg bg-[#4c0315] px-4 py-2 text-sm font-semibold text-white">
              {page} / {totalPages}
            </span>

            <button
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="rounded-lg bg-white p-2 text-[#4c0315] disabled:opacity-40"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Ustaxonalar bandligi */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-[#22191b]">Ustaxonalar bandligi</h2>
            <span className="rounded bg-[#ffdadb] px-2 py-1 text-xs font-semibold text-[#4c0315]">
              Hozirgi holat
            </span>
          </div>

          <p className="mt-1 text-sm text-[#8b7478]">
            Tikuv jarayonidagi faol quvvatlar taqsimoti
          </p>

          <div className="mt-6 space-y-5">
            {atelierLoad.length === 0 ? (
              <p className="rounded-xl bg-[#fff8f8] px-4 py-6 text-sm text-[#8b7478]">
                Tanlangan davrda faol ustaxona yuklamasi yo'q
              </p>
            ) : (
              atelierLoad.map((item) => (
                <div key={item.name}>
                  <div className="mb-2 flex justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#22191b]">{item.name}</span>
                    <span className="whitespace-nowrap font-semibold text-[#4c0315]">
                      {item.percent}% ({item.orders} ta)
                    </span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-[#f5e4e7]">
                    <div
                      className="h-full rounded-full bg-[#6a1b29]"
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-[#22191b]">Tezkor topshiriqlar</h2>
            <Clock size={20} className="text-[#4c0315]" />
          </div>

          <p className="mt-1 text-sm text-[#8b7478]">
            Navbatdagi muhim tadbirlar
          </p>

          <div className="mt-5 space-y-3">
            {quickTasks.length === 0 ? (
              <p className="rounded-xl bg-[#fff8f8] px-4 py-6 text-sm text-[#8b7478]">
                Hozircha tezkor topshiriq yo'q
              </p>
            ) : (
              quickTasks.map((task) => (
                <Link
                  key={task.title + task.href}
                  href={task.href}
                  className="flex items-start gap-3 rounded-lg bg-[#fff0f2] p-4 transition hover:bg-[#ffe6ea]"
                >
                  <Scissors size={19} className="mt-0.5 shrink-0 text-[#4c0315]" />
                  <div>
                    <p className="text-sm font-semibold text-[#22191b]">{task.title}</p>
                    <p className="mt-1 text-xs text-[#8b7478]">{task.description}</p>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Yangi buyurtma */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#efdfe1] bg-[#fff0f2] px-6 py-5">
              <h2 className="text-lg font-bold text-[#4c0315]">
                {editingId ? "Buyurtmani tahrirlash" : "Yangi buyurtma"}
              </h2>
              <button onClick={() => setModal(false)} aria-label="Yopish">
                <X size={21} className="text-[#8b7478]" />
              </button>
            </div>

            <form onSubmit={createOrder} className="space-y-4 p-6">
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#635d58]">Mijoz ismi</label>
                <input
                  required
                  value={form.customer}
                  onChange={(e) => setForm({ ...form, customer: e.target.value })}
                  placeholder="Ism va familiya"
                  className="h-11 w-full rounded-lg bg-[#fff0f2] px-4 text-sm outline-none focus:ring-2 focus:ring-[#6a1b29]/20"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#635d58]">Telefon</label>
                <input
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+998 90 000 00 00"
                  className="h-11 w-full rounded-lg bg-[#fff0f2] px-4 text-sm outline-none"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#635d58]">Atelye</label>
                <select
                  value={form.atelier}
                  onChange={(e) => setForm({ ...form, atelier: e.target.value })}
                  className="h-11 w-full rounded-lg bg-[#fff0f2] px-4 text-sm outline-none"
                >
                  <option>Zarqaynar Royal Atelier</option>
                  <option>Moda Line Premium</option>
                  <option>Usta Abbos Studiyasi</option>
                  <option>Nafis Tikuvchilik</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#635d58]">Mahsulot nomi</label>
                <input
                  required
                  value={form.product}
                  onChange={(e) => setForm({ ...form, product: e.target.value })}
                  placeholder="Masalan: Ko'ylak tikish"
                  className="h-11 w-full rounded-lg bg-[#fff0f2] px-4 text-sm outline-none"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#635d58]">Buyurtma summasi (UZS)</label>
                <input
                  required
                  min="1"
                  type="number"
                  value={form.amount}
                  onChange={(e) => setForm({ ...form, amount: e.target.value })}
                  placeholder="1500000"
                  className="h-11 w-full rounded-lg bg-[#fff0f2] px-4 text-sm outline-none"
                />
              </div>

              <div className="flex justify-end gap-3 border-t border-[#efdfe1] pt-5">
                <button
                  type="button"
                  onClick={() => setModal(false)}
                  className="rounded-lg bg-[#f5e4e7] px-5 py-2.5 text-sm font-semibold text-[#4c0315]"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#4c0315] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#6a1b29]"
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

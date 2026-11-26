
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAdmin } from "@/components/store/AdminStore";
import {
  datePeriodLabels,
  isInDatePeriod,
  type DatePeriod,
} from "@/lib/date";
import {
  Store,
  ShoppingBag,
  Users,
  Wallet,
  TrendingUp,
  Clock,
  ArrowUpRight,
  Activity,
  CalendarDays,
  Download,
  Star,
  ChevronRight,
  Hourglass,
  Plus,
  CheckCircle,
  FileText,
  Bell,
  Headphones,
  Eye,
  Megaphone,
  Scissors,
  ChartNoAxesCombined,
} from "lucide-react";

const chartLabels = {
  weekly: ["Dush", "Sesh", "Chor", "Pay", "Jum", "Shan", "Yak"],
  monthly: ["1-hafta", "2-hafta", "3-hafta", "4-hafta", "5-hafta", "6-hafta", "7-hafta"],
};

const moneyShort = (value: number) =>
  value >= 1_000_000
    ? `${(value / 1_000_000).toFixed(1)}M`
    : String(value).replace(/\B(?=(\d{3})+(?!\d))/g, " ");

const moneyFull = (value: number) =>
  String(value).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so'm";

export default function DashboardPage() {
  const router = useRouter();
  const { orders, ateliers, customers, reviews, platformActive } = useAdmin();
  const [chartPeriod, setChartPeriod] = useState<"weekly" | "monthly">(
    "weekly"
  );
  const [datePeriod, setDatePeriod] = useState<DatePeriod>("30d");

  const scopedOrders = useMemo(
    () => orders.filter((order) => isInDatePeriod(order.date, datePeriod)),
    [orders, datePeriod]
  );
  const paidOrders = scopedOrders.filter(
    (order) => order.status !== "Bekor qilingan"
  );
  const revenue = paidOrders.reduce((sum, order) => sum + order.amount, 0);
  const activeOrders = scopedOrders.filter(
    (order) => order.status === "Yangi" || order.status === "Jarayonda"
  ).length;
  const activeCustomers = customers.filter((customer) => customer.status === "Faol").length;
  const activeAteliers = ateliers.filter((atelier) => atelier.status === "active").length;
  const pending = ateliers.filter((atelier) => atelier.status === "pending");
  const average =
    paidOrders.length > 0 ? Math.round(revenue / paidOrders.length) : 0;
  const delivered = scopedOrders.filter(
    (order) => order.status === "Yetkazildi" || order.status === "Tayyor"
  ).length;
  const conversion =
    scopedOrders.length > 0
      ? Math.round((delivered / scopedOrders.length) * 1000) / 10
      : 0;
  const supportCount =
    reviews.filter((review) => review.status === "Kutilmoqda").length +
    scopedOrders.filter((order) => order.status === "Yangi").length;

  const stats = useMemo(
    () => [
      {
        title: "Jami tushum",
        value: moneyShort(revenue),
        unit: "so'm",
        change: `${paidOrders.length} ta`,
        description: "bekor qilinmagan buyurtmalar",
        icon: Wallet,
      },
      {
        title: "Faol buyurtmalar",
        value: String(activeOrders),
        unit: "ta",
        change: `${scopedOrders.filter((order) => order.status === "Yangi").length} yangi`,
        description: "yangi va jarayondagi",
        icon: ShoppingBag,
      },
      {
        title: "Hamkor atelyelar",
        value: String(activeAteliers),
        unit: "ustaxona",
        change: `${pending.length} ta`,
        description: "tekshiruvda",
        icon: Store,
      },
      {
        title: "Jami mijozlar",
        value: String(customers.length),
        unit: "nafar",
        change: `${activeCustomers} faol`,
        description: "ro'yxatdagi mijozlar",
        icon: Users,
      },
    ],
    [
      revenue,
      paidOrders.length,
      activeOrders,
      scopedOrders,
      activeAteliers,
      pending.length,
      customers.length,
      activeCustomers,
    ]
  );

  const topAteliers = [...ateliers]
    .sort((a, b) => b.orders - a.orders)
    .slice(0, 4);

  const recentOrders = scopedOrders.slice(0, 4);

  const buckets = [0, 0, 0, 0, 0, 0, 0];
  paidOrders.forEach((order, index) => {
    buckets[index % 7] += chartPeriod === "weekly" ? order.amount : order.amount / 2;
  });
  const maxBucket = Math.max(...buckets, 1);
  const points = buckets
    .map((value, index) => {
      const x = 43 + index * 80;
      const y = Math.round(180 - (value / maxBucket) * 140);
      return `${x},${y}`;
    })
    .join(" ");

  const currentChart = {
    labels: chartLabels[chartPeriod],
    points,
  };

  const downloadReport = () => {
    const report = [
      ["Ko'rsatkich", "Qiymat"],
      ["Jami tushum", moneyFull(revenue)],
      ["Faol buyurtmalar", String(activeOrders)],
      ["Hamkor atelyelar", String(activeAteliers)],
      ["Jami mijozlar", String(customers.length)],
      [],
      ["Buyurtma ID", "Mijoz", "Telefon", "Atelye", "Xizmat", "Summa", "Holati"],
      ...scopedOrders.map((order) => [
        order.id,
        order.customer,
        order.phone,
        order.atelier,
        order.product,
        moneyFull(order.amount),
        order.status,
      ]),
    ];

    const csv = "\uFEFF" + report.map((row) => row.join(";")).join("\n");
    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "ateliergo-hisobot.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full space-y-8 pb-12">
      {/* Sarlavha */}
      <div className="flex flex-col justify-between gap-4 pt-2 md:flex-row md:items-end">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <span className={`h-2 w-2 animate-pulse rounded-full ${platformActive ? "bg-green-500" : "bg-red-500"}`} />
            <span className="text-xs font-semibold uppercase tracking-wider text-[#635d58]">
              Tizim holati: {platformActive ? "Ochiq" : "Yopiq"}
            </span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-[#4c0315] md:text-3xl">
            Boshqaruv paneli
          </h1>

          <p className="mt-2 text-sm text-[#8b7478]">
            Platformadagi tikuvchilik faoliyati, tushumlar va hamkorlar oqimi
            dinamikasi
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 rounded-lg bg-[#f5e4e7] px-3 py-2.5 text-sm text-[#4c0315]">
            <CalendarDays size={17} />
            <select
              value={datePeriod}
              onChange={(event) =>
                setDatePeriod(event.target.value as DatePeriod)
              }
              className="bg-transparent text-sm font-medium outline-none"
            >
              {(Object.keys(datePeriodLabels) as DatePeriod[]).map((key) => (
                <option key={key} value={key}>
                  {datePeriodLabels[key]}
                </option>
              ))}
            </select>
          </label>

          <button
            onClick={downloadReport}
            className="flex items-center gap-2 rounded-lg bg-[#4c0315] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#6a1b29]"
          >
            <Download size={17} />
            Hisobot yuklash
          </button>
        </div>
      </div>

      {/* Statistikalar */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="group relative overflow-hidden rounded-3xl border border-[#efdfe1] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="absolute -bottom-6 -right-6 h-24 w-24 rounded-full bg-[#fff0f2] transition duration-500 group-hover:scale-125" />

              <div className="relative z-10 flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-[#8b7478]">
                    {item.title}
                  </p>

                  <h2 className="mt-3 text-2xl font-bold text-[#22191b]">
                    {item.value}
                    <span className="ml-1 text-sm font-normal text-[#8b7478]">
                      {item.unit}
                    </span>
                  </h2>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#fbeaec] text-[#4c0315]">
                  <Icon size={24} />
                </div>
              </div>

              <div className="relative z-10 mt-5 flex flex-wrap items-center gap-2 text-xs">
                <span className="flex items-center gap-1 rounded-full bg-green-50 px-2 py-1 font-semibold text-green-700">
                  {item.title === "Faol buyurtmalar" ? (
                    <Hourglass size={13} />
                  ) : (
                    <TrendingUp size={13} />
                  )}
                  {item.change}
                </span>

                <span className="text-[#a18b8f]">{item.description}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Grafik va reyting */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        {/* Grafik */}
        <div className="rounded-2xl border border-[#efdfe1] bg-white p-5 shadow-sm xl:col-span-8 md:p-6">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#8b7478]">
                Moliyaviy tahlil
              </span>

              <h2 className="mt-1 text-lg font-bold text-[#22191b]">
                Buyurtmalar va tushum dinamikasi
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs text-[#635d58]">
              <span className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#6a1b29]" />
                Tushum
              </span>

              <span className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#cdc5be]" />
                Buyurtmalar
              </span>

              <div className="flex rounded-lg bg-[#f5e4e7] p-1">
                <button
                  onClick={() => setChartPeriod("weekly")}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                    chartPeriod === "weekly"
                      ? "bg-[#4c0315] text-white shadow-sm"
                      : "text-[#635d58]"
                  }`}
                >
                  Haftalik
                </button>

                <button
                  onClick={() => setChartPeriod("monthly")}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                    chartPeriod === "monthly"
                      ? "bg-[#4c0315] text-white shadow-sm"
                      : "text-[#635d58]"
                  }`}
                >
                  Oylik
                </button>
              </div>
            </div>
          </div>

          <div className="h-64 w-full">
            <svg
              viewBox="0 0 600 220"
              preserveAspectRatio="none"
              className="h-full w-full overflow-visible"
            >
              <defs>
                <linearGradient id="revenueGradient" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#6a1b29" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#6a1b29" stopOpacity="0" />
                </linearGradient>

                <linearGradient id="barGradient" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#cdc5be" />
                  <stop offset="100%" stopColor="#eae1da" />
                </linearGradient>
              </defs>

              {[20, 70, 120, 170, 210].map((y) => (
                <line
                  key={y}
                  x1="0"
                  x2="600"
                  y1={y}
                  y2={y}
                  stroke="#f5e4e7"
                  strokeDasharray="4 4"
                />
              ))}

              {[110, 80, 95, 60, 45, 70, 30].map((height, index) => (
                <rect
                  key={index}
                  x={35 + index * 80}
                  y={210 - height}
                  width="16"
                  height={height}
                  rx="4"
                  fill="url(#barGradient)"
                />
              ))}

              <polyline
                points={`43,210 ${currentChart.points}`}
                fill="none"
                stroke="none"
              />

              <polygon
                points={`43,210 ${currentChart.points} 523,210`}
                fill="url(#revenueGradient)"
              />

              <polyline
                points={currentChart.points}
                fill="none"
                stroke="#6a1b29"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {currentChart.points.split(" ").map((point, index) => {
                const [cx, cy] = point.split(",").map(Number);

                return (
                  <circle
                    key={index}
                    cx={cx}
                    cy={cy}
                    r="4.5"
                    fill="#6a1b29"
                    stroke="white"
                    strokeWidth="2"
                  />
                );
              })}
            </svg>
          </div>

          <div className="flex justify-between gap-1 px-1 pt-3 text-[10px] text-[#8b7478] sm:text-xs">
            {currentChart.labels.map((label, index) => (
              <span
                key={label}
                className={index === 6 ? "font-bold text-[#4c0315]" : ""}
              >
                {label}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-col justify-between gap-4 rounded-xl bg-[#fff0f2] p-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#fbeaec] text-[#4c0315]">
                <ChartNoAxesCombined size={21} />
              </div>

              <div>
                <p className="text-sm font-bold text-[#22191b]">
                  Eng yuqori ko'rsatkich
                </p>
                <p className="mt-1 text-xs text-[#8b7478]">
                  {paidOrders.length} ta hisoblangan buyurtma bo'yicha taqsimot
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div>
                <p className="text-xs text-[#8b7478]">O'rtacha chek</p>
                <p className="mt-1 font-bold text-[#4c0315]">
                  {moneyFull(average)}
                </p>
              </div>

              <div>
                <p className="text-xs text-[#8b7478]">Konversiya darajasi</p>
                <p className="mt-1 font-bold text-[#22191b]">{conversion}%</p>
              </div>
            </div>
          </div>
        </div>

        {/* Eng faol atelyelar */}
        <div className="rounded-2xl border border-[#efdfe1] bg-white p-5 shadow-sm xl:col-span-4 md:p-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#8b7478]">
                Reyting
              </span>

              <h2 className="mt-1 text-lg font-bold text-[#22191b]">
                Eng faol atelyelar
              </h2>
            </div>

            <Link
              href="/atelyelar"
              className="flex items-center text-xs font-semibold text-[#4c0315] hover:underline"
            >
              Barchasi <ChevronRight size={16} />
            </Link>
          </div>

          <div className="space-y-3">
            {topAteliers.map((atelier) => (
              <Link
                key={atelier.id}
                href={`/atelyelar/${atelier.id}`}
                className="flex items-center justify-between gap-2 rounded-xl bg-[#fff8f8] p-3 transition hover:bg-[#fff0f2]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#f5e4e7] text-sm font-bold text-[#4c0315]">
                    {atelier.initials}
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#22191b]">
                      {atelier.name}
                    </p>

                    <div className="mt-1 flex items-center gap-2 text-xs text-[#8b7478]">
                      <span className="flex items-center gap-1 text-amber-600">
                        <Star size={13} fill="currentColor" />
                        {atelier.reviews ? atelier.rating : "—"}
                      </span>

                      <span>•</span>
                      <span>{atelier.orders} buyurtma</span>
                    </div>
                  </div>
                </div>

                <span className="shrink-0 rounded-full bg-[#ffdadb] px-2 py-1 text-[10px] font-semibold text-[#4c0315]">
                  {atelier.status === "active"
                    ? "Faol"
                    : atelier.status === "pending"
                      ? "Tekshiruvda"
                      : "Blok"}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* So'nggi buyurtmalar va amallar */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        {/* Buyurtmalar jadvali */}
        <div className="rounded-2xl border border-[#efdfe1] bg-white p-5 shadow-sm xl:col-span-8 md:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#8b7478]">
                Tranzaksiyalar
              </span>

              <h2 className="mt-1 text-lg font-bold text-[#22191b]">
                So'nggi buyurtmalar
              </h2>
            </div>

            <Link
              href="/buyurtmalar"
              className="rounded-lg bg-[#ffdadb] px-3 py-2 text-xs font-semibold text-[#4c0315] transition hover:bg-[#4c0315] hover:text-white"
            >
              Barchasini ko'rish
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left">
              <thead>
                <tr className="bg-[#fff0f2] text-[11px] uppercase tracking-wider text-[#8b7478]">
                  <th className="rounded-l-lg px-3 py-3">Buyurtma ID</th>
                  <th className="px-3 py-3">Mijoz</th>
                  <th className="px-3 py-3">Atelye</th>
                  <th className="px-3 py-3">Xizmat turi</th>
                  <th className="px-3 py-3">Summa</th>
                  <th className="px-3 py-3">Holati</th>
                  <th className="rounded-r-lg px-3 py-3 text-right">Vaqt</th>
                </tr>
              </thead>

              <tbody>
                {recentOrders.map((order) => (
                  <tr
                    key={order.id}
                    onClick={() => router.push(`/buyurtmalar/${order.id}`)}
                    className="cursor-pointer border-b border-[#f5e4e7] text-xs transition hover:bg-[#fff8f8]"
                  >
                    <td className="px-3 py-4 font-bold text-[#4c0315]">
                      #{order.id}
                    </td>

                    <td className="px-3 py-4">
                      <p className="font-semibold text-[#22191b]">
                        {order.customer}
                      </p>
                      <p className="mt-1 text-[#8b7478]">{order.phone}</p>
                    </td>

                    <td className="px-3 py-4 font-medium text-[#22191b]">
                      {order.atelier}
                    </td>

                    <td className="px-3 py-4 text-[#635d58]">
                      {order.product}
                    </td>

                    <td className="px-3 py-4 font-semibold text-[#22191b]">
                      {moneyFull(order.amount)}
                    </td>

                    <td className="px-3 py-4">
                      <span className="whitespace-nowrap rounded-full bg-[#ffdadb] px-2.5 py-1 text-[10px] font-semibold text-[#4c0315]">
                        {order.status}
                      </span>
                    </td>

                    <td className="whitespace-nowrap px-3 py-4 text-right text-[#8b7478]">
                      {order.date}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* O'ng taraf */}
        <div className="flex flex-col gap-5 xl:col-span-4">
          {/* Tekshiruv kutayotganlar */}
          <div className="rounded-2xl border border-[#efdfe1] bg-white p-5 shadow-sm">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle size={20} className="text-[#4c0315]" />
                <h3 className="font-bold text-[#22191b]">
                  Tekshiruv kutayotganlar
                </h3>
              </div>

              <span className="rounded-full bg-[#4c0315] px-2.5 py-1 text-[10px] font-semibold text-white">
                {pending.length} ta
              </span>
            </div>

            <div className="space-y-3">
              {pending.length === 0 ? (
                <p className="text-sm text-[#8b7478]">Tekshiruvdagi atelye yo'q</p>
              ) : (
                pending.map((atelier) => (
                  <div key={atelier.id} className="rounded-xl bg-[#fff0f2] p-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-[#22191b]">
                          {atelier.name}
                        </p>
                        <p className="mt-1 text-xs text-[#8b7478]">
                          Toshkent, {atelier.district}
                        </p>
                        <p className="mt-2 text-[11px] text-[#4c0315]">
                          {atelier.owner}
                        </p>
                      </div>
                      <Link
                        href={`/atelyelar/${atelier.id}`}
                        className="shrink-0 rounded-lg bg-[#4c0315] px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-[#6a1b29]"
                      >
                        Ko'rish
                      </Link>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Tezkor amallar */}
          <div className="flex flex-1 flex-col rounded-2xl border border-[#efdfe1] bg-white p-5 shadow-sm">
            <h3 className="mb-4 font-bold text-[#22191b]">Tezkor amallar</h3>

            <div className="mb-4 grid grid-cols-2 gap-3">
              <Link
                href="/atelyelar"
                className="group flex flex-col items-center rounded-xl bg-[#fff8f8] p-4 text-center transition hover:bg-[#fff0f2]"
              >
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-[#fbeaec] text-[#4c0315] transition group-hover:scale-110">
                  <Plus size={21} />
                </div>

                <span className="text-xs font-bold text-[#22191b]">
                  Yangi atelye
                </span>

                <span className="mt-1 text-[10px] text-[#8b7478]">
                  Qo'lda kiritish
                </span>
              </Link>

              <Link
                href="/profil"
                className="group flex flex-col items-center rounded-xl bg-[#fff8f8] p-4 text-center transition hover:bg-[#fff0f2]"
              >
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-[#fbeaec] text-[#4c0315] transition group-hover:scale-110">
                  <Megaphone size={21} />
                </div>

                <span className="text-xs font-bold text-[#22191b]">
                  Xabarnoma
                </span>

                <span className="mt-1 text-[10px] text-[#8b7478]">
                  Sozlamalarga o'tish
                </span>
              </Link>
            </div>

            <Link
              href="/sharhlar"
              className="mt-auto flex items-center justify-between rounded-xl bg-[#f5e4e7] p-3 transition hover:bg-[#efdfe1]"
            >
              <div className="flex items-center gap-2">
                <Headphones size={20} className="text-[#4c0315]" />

                <span className="text-xs font-semibold text-[#22191b]">
                  Kutayotgan so'rovlar
                </span>
              </div>

              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#4c0315] text-xs font-bold text-white">
                {supportCount}
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Pastki ma'lumot */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#efdfe1] pt-5 text-xs text-[#a18b8f]">
        <span>AtelierGo Admin Panel</span>
        <span className="flex items-center gap-2">
          <Activity size={14} />
          {platformActive ? "Platforma faol ishlamoqda" : "Platforma vaqtincha yopiq"}
        </span>
      </div>
    </div>
  );
}

import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export default function DetailPage({
  backHref,
  backLabel,
  eyebrow,
  title,
  description,
  badge,
  children,
}: {
  backHref: string;
  backLabel: string;
  eyebrow: string;
  title: string;
  description?: string;
  badge?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Link
        href={backHref}
        className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-[#4c0315] shadow-sm ring-1 ring-[#efdfe1] transition hover:bg-[#fbeaec]"
      >
        <ChevronLeft size={16} />
        {backLabel}
      </Link>

      <section className="overflow-hidden rounded-3xl border border-[#efdfe1] bg-white shadow-[0_22px_48px_-32px_rgba(76,3,21,0.5)]">
        <div className="border-b border-[#efdfe1] bg-[linear-gradient(135deg,#fff8f8_0%,#fbeaec_55%,#fff0f2_100%)] px-6 py-6 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8b7478]">
            {eyebrow}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight text-[#22191b] sm:text-3xl">
              {title}
            </h1>
            {badge}
          </div>
          {description ? (
            <p className="mt-2 text-sm text-[#635d58]">{description}</p>
          ) : null}
        </div>
        <div className="space-y-6 p-6 sm:p-8">{children}</div>
      </section>
    </div>
  );
}

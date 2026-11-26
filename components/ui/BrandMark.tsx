type BrandMarkProps = {
  className?: string;
  size?: "sm" | "md" | "lg";
  onDark?: boolean;
};

const sizes = {
  sm: "text-xl",
  md: "text-2xl",
  lg: "text-4xl",
};

export default function BrandMark({
  className = "",
  size = "md",
  onDark = false,
}: BrandMarkProps) {
  return (
    <span
      className={`font-display font-semibold tracking-tight ${sizes[size]} ${className}`}
    >
      <span className={onDark ? "text-white" : "text-[#4c0315]"}>Atelier</span>
      <span className={onDark ? "text-[#ffdadb]" : "text-[#c45c6a]"}>Go</span>
    </span>
  );
}

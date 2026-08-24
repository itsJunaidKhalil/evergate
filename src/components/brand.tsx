import { Logo } from "@/components/logo";
import { cn } from "@/lib/utils";

type BrandSize = "sm" | "md" | "lg";

const SIZES: Record<
  BrandSize,
  { gap: string; mark: string; name: string; sub: string }
> = {
  sm: {
    gap: "gap-2.5",
    mark: "h-9 w-9",
    name: "text-base sm:text-lg",
    sub: "mt-[3px] text-[8px] tracking-[0.26em] sm:text-[9px]",
  },
  md: {
    gap: "gap-2.5 sm:gap-3",
    mark: "h-10 w-10 sm:h-11 sm:w-11",
    name: "text-lg sm:text-xl",
    sub: "mt-[3px] text-[8px] tracking-[0.28em] sm:text-[9px] sm:tracking-[0.3em]",
  },
  lg: {
    gap: "gap-3 sm:gap-4",
    mark: "h-14 w-14 sm:h-16 sm:w-16 md:h-20 md:w-20",
    name: "text-[clamp(2rem,8vw,3.75rem)]",
    sub: "mt-1.5 text-[10px] tracking-[0.34em] sm:mt-2 sm:text-xs sm:tracking-[0.4em] md:text-sm",
  },
};

type BrandProps = {
  size?: BrandSize;
  className?: string;
};

export function Brand({ size = "md", className }: BrandProps) {
  const s = SIZES[size];

  return (
    <span className={cn("inline-flex items-center", s.gap, className)}>
      <Logo className={cn("shrink-0", s.mark)} />
      <span className="flex flex-col leading-none">
        <span className={cn("font-bold tracking-[0.04em] text-blue", s.name)}>
          EverGate
        </span>
        <span
          className={cn("font-mono uppercase text-accent", s.sub)}
        >
          Technologies
        </span>
      </span>
    </span>
  );
}

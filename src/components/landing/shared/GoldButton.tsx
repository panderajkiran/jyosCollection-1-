import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GoldButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "solid" | "ghost";
  children: ReactNode;
}

export const GoldButton = forwardRef<HTMLButtonElement, GoldButtonProps>(
  ({ variant = "solid", className, children, ...props }, ref) => {
    const base =
      "group relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-all duration-500 will-change-transform";

    if (variant === "ghost") {
      return (
        <button
          ref={ref}
          className={cn(
            base,
            "border border-primary/30 text-foreground/90 hover:border-primary/70 hover:text-primary",
            className,
          )}
          {...props}
        >
          {children}
        </button>
      );
    }

    return (
      <button
        ref={ref}
        className={cn(
          base,
          "text-white ring-1 ring-white/30 shadow-[0_12px_40px_-10px_rgba(0,0,0,0.45)] hover:-translate-y-0.5 hover:shadow-[0_20px_60px_-10px_rgba(133,14,53,0.55)]",
          className,
        )}
        style={{
          background: "linear-gradient(135deg, #b01e4a 0%, #850e35 55%, #5e071e 100%)",
        }}
        {...props}
      >
        <span className="relative z-10 flex items-center gap-2">{children}</span>
        <span
          className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "linear-gradient(120deg, transparent 30%, rgba(255,255,255,0.3) 50%, transparent 70%)",
            backgroundSize: "200% 100%",
            animation: "shimmer 2.5s linear infinite",
          }}
        />
      </button>
    );
  },
);
GoldButton.displayName = "GoldButton";

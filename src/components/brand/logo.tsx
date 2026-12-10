import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  withWordmark?: boolean;
  size?: number;
}

export function Logo({ className, withWordmark = true, size = 28 }: LogoProps) {
  return (
    <div className={cn("inline-flex items-center gap-2", className)}>
      <span
        className="relative inline-flex items-center justify-center rounded-md text-white"
        style={{
          width: size,
          height: size,
          background: "#2F5FE6",
        }}
        aria-hidden
      >
        <svg
          width={size * 0.55}
          height={size * 0.55}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 2L4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6l-8-4z"
            stroke="white"
            strokeWidth="1.8"
            strokeLinejoin="round"
            opacity="0.95"
          />
          <path
            d="M9 12l2 2 4-4"
            stroke="white"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      {withWordmark && (
        <span className="whitespace-nowrap text-base font-semibold">
          Zenkyra<span className="text-brand-600 dark:text-brand-400"> AI</span>
        </span>
      )}
    </div>
  );
}

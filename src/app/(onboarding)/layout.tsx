import { Logo } from "@/components/brand/logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";

export default function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen flex-col bg-background">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-grid opacity-30 mask-fade-b" />
      <header className="flex items-center justify-between border-b border-border/60 px-6 py-4">
        <Logo />
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <ThemeToggle />
        </div>
      </header>
      <main className="flex-1">{children}</main>
    </div>
  );
}

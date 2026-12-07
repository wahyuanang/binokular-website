import type { ReactNode } from "react";

export function NavbarFrame({ children }: { children: ReactNode }) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#e8e8e8] bg-white shadow-[0_2px_7px_rgba(0,0,0,.06)]">
      {children}
    </header>
  );
}

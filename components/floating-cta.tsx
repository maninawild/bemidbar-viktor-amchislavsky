"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function FloatingCta() {
  const pathname = usePathname();

  if (pathname === "/") {
    return null;
  }

  return (
    <Link className="floating-cta" href="/contacts?tema=Экскурсия">
      Оставить заявку
    </Link>
  );
}

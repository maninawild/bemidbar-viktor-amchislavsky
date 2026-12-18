"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BemidbarLogo } from "@/components/bemidbar-logo";
import { navItems } from "@/lib/site";
import { SocialLinks } from "@/components/social-links";

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <header className="site-header" data-menu-open={menuOpen}>
      <Link className="brand" href="/" aria-label="На главную">
        <BemidbarLogo variant="header" theme="dark" showSubtitle={false} />
      </Link>
      <button
        aria-controls="main-navigation"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
        className="menu-toggle"
        onClick={() => setMenuOpen((isOpen) => !isOpen)}
        type="button"
      >
        <span aria-hidden="true" />
        <span aria-hidden="true" />
        <span aria-hidden="true" />
        <span className="visually-hidden">Меню</span>
      </button>
      <nav className="nav" id="main-navigation" aria-label="Основная навигация">
        {navItems.map((item) => {
          const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

          return (
            <Link
              aria-current={isActive ? "page" : undefined}
              className={isActive ? "active" : undefined}
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              prefetch={item.href !== "/"}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
      <SocialLinks className="header-socials" />
    </header>
  );
}

"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  ["/", "خانه"], ["/about", "درباره ما"], ["/services", "خدمات"], ["/products", "محصولات"],
  ["/portfolio", "نمونه‌کارها"], ["/blog", "وبلاگ"], ["/team", "تیم"], ["/pricing", "قیمت‌ها"],
  ["/faq", "سؤالات متداول"], ["/contact", "تماس"],
];

export default function Nav() {
  const path = usePathname();
  return (
    <header className="border-b border-line bg-surface">
      <nav aria-label="منوی اصلی" className="mx-auto flex max-w-4xl flex-wrap gap-1 px-4 py-3 text-sm">
        {links.map(([href, label]) => (
          <Link key={href} href={href} aria-current={path === href ? "page" : undefined}
            className="rounded px-3 py-1.5 hover:text-accent aria-[current=page]:bg-accent aria-[current=page]:text-on-accent">
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

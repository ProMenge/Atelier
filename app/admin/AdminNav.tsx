"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/journal", label: "Journal" },
  { href: "/admin/messages", label: "Messages" },
];

export function AdminNav() {
  const path = usePathname();
  return (
    <nav aria-label="Admin">
      <ul className="flex gap-6">
        {links.map((l) => {
          const current = path === l.href || path.startsWith(`${l.href}/`);
          return (
            <li key={l.href}>
              <Link href={l.href} aria-current={current ? "page" : undefined} className={`inline-flex min-h-11 items-center text-ui ${current ? "underline underline-offset-[6px]" : "text-mute no-underline"}`}>
                {l.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

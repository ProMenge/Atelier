"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// On the contact page the footer offers email instead of linking to itself.
export function FooterCta({ email }: { email: string }) {
  const onContact = usePathname() === "/contact";
  return onContact ? (
    <p className="col-span-12 text-title md:col-span-6">
      Prefer email?{" "}
      <a href={`mailto:${email}`} className="link-strong">
        Write to us.
      </a>
    </p>
  ) : (
    <Link href="/contact" className="link-strong col-span-12 self-start text-title underline-offset-8 md:col-span-6">
      Start a conversation
    </Link>
  );
}

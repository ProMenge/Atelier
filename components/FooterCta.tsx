"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// On the contact page the footer offers email instead of linking to itself.
export function FooterCta({ email }: { email: string }) {
  const onContact = usePathname() === "/contact";
  return onContact ? (
    <p className="col-span-12 text-title md:col-span-12 lg:col-span-6">
      Prefer email?{" "}
      <a href={`mailto:${email}`} className="link-strong inline-flex min-h-11 items-center">
        Write to us.
      </a>
    </p>
  ) : (
    <Link href="/contact" data-magnetic className="link-strong col-span-12 inline-flex min-h-11 items-center self-start justify-self-start text-title underline-offset-8 md:col-span-12 lg:col-span-6">
      Start a conversation
    </Link>
  );
}

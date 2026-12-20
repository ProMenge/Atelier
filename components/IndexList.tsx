"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Photo } from "@/components/Photo";
import type { Img } from "@/lib/images";

type Row = { slug: string; title: string; place: string; status: string; year: number; cover: Img };

// MOTION #14 Plan Trace, calm version. On wide screens with a fine pointer, a fixed 4:5 slot beside the
// list shows the hovered (or focused) project. The slot opens once; between rows a strip of covers
// slides to the right one. The strip mounts on first intent, so the list costs nothing until then.
export function IndexList({ rows }: { rows: Row[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);
  const leave = useRef<number | undefined>(undefined);

  const show = (i: number) => {
    window.clearTimeout(leave.current);
    setMounted(true);
    setIndex(i);
  };
  const hide = () => {
    leave.current = window.setTimeout(() => setIndex(null), 120);
  };

  return (
    <div className="grid-12 items-start">
      <ul className="col-span-12 border-t border-ink lg:col-span-8" onMouseLeave={hide} onBlur={hide}>
        {rows.map((p, i) => (
          <li key={p.slug} className="border-b border-rule">
            <Link
              href={`/projects/${p.slug}`}
              onMouseEnter={() => show(i)}
              onFocus={() => show(i)}
              className="row-survey grid-12 items-baseline gap-y-1 py-5 no-underline hover:text-ink"
            >
              <span className="col-span-12 text-[clamp(1.5rem,2.4vw,2.25rem)] tracking-[-0.025em] md:col-span-6">{p.title}</span>
              <span className="col-span-4 text-[0.9375rem] text-mute md:col-span-2">{p.place}</span>
              <span className="col-span-4 text-[0.9375rem] text-mute md:col-span-2">{p.status}</span>
              <span className="col-span-4 text-right text-[0.9375rem] text-mute md:col-span-2">{p.year}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div aria-hidden="true" className="index-slot col-span-3 col-start-10 hidden lg:sticky lg:top-24 lg:block" data-open={index !== null}>
        <div className="aspect-4/5 overflow-hidden bg-stone">
          {mounted && (
            <div className="index-strip h-full" style={{ ["--n" as string]: index ?? 0 }}>
              {rows.map((p) => (
                <Photo key={p.slug} image={p.cover} ratio="4 / 5" sizes="20vw" decorative className="h-full" />
              ))}
            </div>
          )}
        </div>
        <p className="mt-3 text-small text-mute">{index !== null ? `${rows[index].title}, ${rows[index].year}` : "\u00a0"}</p>
      </div>
    </div>
  );
}

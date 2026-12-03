import type { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function StaticPage({
  eyebrow,
  title,
  updated,
  children,
}: {
  eyebrow: string;
  title: string;
  updated?: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-paper">
      <Navbar />

      <main className="mx-auto max-w-3xl px-6 py-16">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink">{title}</h1>
        {updated && <p className="mt-2 text-sm text-ink-soft">Last updated {updated}</p>}

        <div className="mt-8 flex flex-col gap-4 text-sm leading-relaxed text-ink-soft">{children}</div>
      </main>

      <Footer />
    </div>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-4">
      <h2 className="font-display text-base font-semibold text-ink">{title}</h2>
      <div className="mt-2 flex flex-col gap-3">{children}</div>
    </section>
  );
}

export function List({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-1.5 pl-5">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
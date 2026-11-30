import Link from "next/link";
import { site } from "@/lib/content";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-32 border-t border-line md:mt-48">
      <div className="mx-auto grid max-w-site gap-14 px-5 py-16 md:grid-cols-12 md:px-10 md:py-24">
        <div className="md:col-span-6">
          <Link href="/" className="font-display text-[clamp(1.8rem,4vw,3.2rem)] font-semibold uppercase leading-none tracking-[-0.01em] text-paper">
            {site.artistName}
          </Link>
          <p className="mt-4 text-[11px] uppercase tracking-[0.3em] text-mute">{site.role}</p>
        </div>
        <div className="md:col-span-3">
          <p className="mb-4 text-[10px] uppercase tracking-[0.3em] text-mute">Contact</p>
          <a href={`mailto:${site.email}`} className="text-[14px] text-paper/90 underline-offset-4 transition-colors hover:text-paper hover:underline">
            {site.email}
          </a>
        </div>
        <div className="md:col-span-3">
          <p className="mb-4 text-[10px] uppercase tracking-[0.3em] text-mute">Follow</p>
          <ul className="space-y-2">
            {site.social.map((s) => (
              <li key={s.label}>
                <a href={s.url} target="_blank" rel="noreferrer" className="text-[14px] text-paper/90 underline-offset-4 transition-colors hover:text-paper hover:underline">
                  {s.label} <span aria-hidden className="text-mute">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-site flex-col justify-between gap-2 border-t border-line px-5 py-6 text-[10px] uppercase tracking-[0.25em] text-mute md:flex-row md:px-10">
        <span>© {year} {site.artistName}. All rights reserved.</span>
        <span>All imagery © respective productions</span>
      </div>
    </footer>
  );
}

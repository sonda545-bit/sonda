import { LineButton } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-site flex-col justify-center px-5 pt-32 md:px-10">
      <p className="text-[11px] uppercase tracking-[0.3em] text-mute">404</p>
      <h1 className="mt-4 font-display text-[clamp(2rem,5vw,4rem)] font-semibold uppercase">Page not found</h1>
      <div className="mt-10"><LineButton href="/">Back Home</LineButton></div>
    </section>
  );
}

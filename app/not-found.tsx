import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[calc(100svh-var(--footer-h))] items-center bg-ink pt-[var(--header-h)] text-white">
      <div className="container-x">
        <p className="display text-[clamp(3rem,2rem+10vw,11rem)] text-white/15">404</p>
        <h1 className="display mt-2 text-[clamp(2rem,1.4rem+2.4vw,3.4rem)] text-white">
          This page has <strong>moved on</strong>
        </h1>
        <p className="mt-4 max-w-md text-white/75">Breathe in, breathe out — and try one of these instead.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/" variant="light">
            Home
          </Button>
          <Button href="/timetables-and-yoga-schedule/" variant="outline-light">
            Timetable
          </Button>
        </div>
      </div>
    </section>
  );
}

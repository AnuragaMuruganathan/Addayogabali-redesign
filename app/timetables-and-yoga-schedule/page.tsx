import { PageHero } from "@/components/sections/PageHero";
import { MomenceSchedule } from "@/components/sections/MomenceSchedule";
import { BookingStrip } from "@/components/home/HomeSections";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export const metadata = {
  title: "Timetable & Yoga Schedule — Yoga Classes in Canggu | ADDA Yoga",
  description: "This week's yoga, breathwork and meditation classes at ADDA Yoga Canggu. Book free online, pay at reception.",
  alternates: { canonical: "/timetables-and-yoga-schedule/" },
};

export default function TimetablePage() {
  return (
    <>
      <PageHero
        title="This week at"
        emphasis="the studio"
        intro="Tap “Book now”, choose “Book for free now and pay later”, and get your confirmation by email."
        image="/media/2025/11/unnamed-1.webp"
        cta={[
          { label: "Pricing", href: "/pricing-and-membership/" },
          { label: "Class styles", href: "/classes-membership/" },
        ]}
      />
      <BookingStrip cta={false} />
      <section className="section bg-mist">
        <div className="container-x">
          <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-5">
            <h2 className="h-section">
              Class <strong>schedule</strong>
            </h2>
            <p className="max-w-md text-[15px]">
              Times show in your timezone — select <strong className="text-ink">Makassar (WITA)</strong> for Bali time.
            </p>
          </Reveal>
          <MomenceSchedule />
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/pricing-and-membership/">Class packs &amp; memberships</Button>
            <Button href="/studio-etiquettes/" variant="outline">
              Studio etiquette
            </Button>
          </div>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}

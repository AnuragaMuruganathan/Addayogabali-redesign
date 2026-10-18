import { RevealGroup, RevealItem } from "@/components/ui/Reveal";

export const bookingSteps = [
  { t: "Message us on WhatsApp", d: "Tell us the date, place and group size." },
  { t: "Choose your practice", d: "Yoga, breathwork, sound healing or a ceremony." },
  { t: "Pay your deposit online", d: "Your teacher and time slot are confirmed." },
  { t: "We come to you", d: "Your teacher arrives with everything needed." },
];

export function Steps({ steps = bookingSteps, dark }: { steps?: { t: string; d: string }[]; dark?: boolean }) {
  return (
    <RevealGroup className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((s, i) => (
        <RevealItem key={s.t} className={`border-t py-6 ${dark ? "border-white/15 text-white/75" : "border-line"}`}>
          <span aria-hidden className={`block text-[15px] font-semibold tabular-nums ${dark ? "text-white/60" : "text-slate"}`}>
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className={`mt-3 text-[17px] font-semibold ${dark ? "text-white" : "text-ink"}`}>{s.t}</h3>
          <p className="mt-1.5 text-[15px] leading-relaxed">{s.d}</p>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}

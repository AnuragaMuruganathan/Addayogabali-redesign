import { RevealGroup, RevealItem } from "@/components/ui/Reveal";

export const bookingSteps = [
  { t: "Message us on WhatsApp", d: "Tell us the date, place and group size." },
  { t: "Choose your practice", d: "Yoga, breathwork, sound healing or a ceremony." },
  { t: "Pay your deposit online", d: "Your teacher and time slot are confirmed." },
  { t: "We come to you", d: "Your teacher arrives with everything needed." },
];

export function Steps({ steps = bookingSteps, dark }: { steps?: { t: string; d: string }[]; dark?: boolean }) {
  return (
    <RevealGroup className="grid gap-px overflow-hidden rounded-md bg-line/70 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((s, i) => (
        <RevealItem key={s.t} className={dark ? "bg-charcoal p-7 text-white/75" : "bg-white p-7"}>
          <span className={`block text-[44px] font-light leading-none ${dark ? "text-white/30" : "text-slate/50"}`}>
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className={`mt-6 text-[17px] font-semibold ${dark ? "text-white" : "text-ink"}`}>{s.t}</h3>
          <p className="mt-2 text-[14.5px] leading-relaxed">{s.d}</p>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}

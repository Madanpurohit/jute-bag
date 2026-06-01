import { Reveal } from "@/components/Reveal";
import { LeafIcon, WeaveIcon, HandIcon, SproutIcon } from "@/components/icons";

const values = [
  {
    icon: LeafIcon,
    title: "Eco-Friendly",
    copy: "Jute is biodegradable and renewable — a fibre that gives back to the soil it grows from.",
  },
  {
    icon: WeaveIcon,
    title: "Durable",
    copy: "Tightly woven and well finished, built to be carried for years rather than seasons.",
  },
  {
    icon: HandIcon,
    title: "Handcrafted",
    copy: "Cut, printed, and stitched by skilled makers in India — never mass-stamped.",
  },
  {
    icon: SproutIcon,
    title: "Conscious Choice",
    copy: "A beautiful everyday object that also happens to be a responsible one.",
  },
];

export function ValuesStrip() {
  return (
    <section className="bg-ink py-section text-cream">
      <div className="container-edge">
        <Reveal>
          <p className="eyebrow text-jute">Why jute</p>
          <h2 className="mt-4 max-w-2xl text-h2 text-cream">
            Quietly made, made to last.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ icon: Icon, title, copy }, i) => (
            <Reveal key={title} delay={i * 0.08}>
              <div className="flex flex-col">
                <Icon className="h-10 w-10 text-jute" />
                <h3 className="mt-5 font-display text-xl text-cream">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-cream/65">
                  {copy}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

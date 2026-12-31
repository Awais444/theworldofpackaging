import { Button } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { CurvedSlider } from "@/components/home/CurvedSlider";
import { HeroRotator } from "@/components/home/HeroRotator";
import { quoteHref } from "@/content/links";
import { sliderItems } from "@/lib/homeWork";

// First word is server-rendered and is the reduced-motion fallback.
const words = ["pouches.", "labels.", "cartons.", "rigid boxes.", "mailer boxes."];

/** Homepage hero: white first screen, one centred headline and the curved photo slider rising from the bottom. */
export function HomeHero() {
  return (
    <section className="hero-in home-hero bg-white text-ink-900">
      <div data-hero-focus className="home-hero-text container-x text-center">
        <h1 data-hero-line className="home-hero-title font-heading font-bold">
          <span className="sr-only">We design and print your pouches, labels, cartons, rigid boxes and mailer boxes.</span>
          {/* Phones: "your" ends the first sentence line. Wider screens: it stands beside the changing word. */}
          <span aria-hidden="true" className="block">
            We design <br className="sm:hidden" />
            and print <span className="sm:hidden">your</span>
          </span>
          <HeroRotator words={words} lead="your" />
        </h1>
        <p data-hero-line className="mx-auto mt-5 max-w-[52ch] text-[17px] leading-relaxed text-ink-500 lg:text-lg">
          Brand identity, packaging design and rigid boxes from our own factory.
        </p>
        <div data-hero-line className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href={quoteHref} variant="accent" size="lg" arrow>
            Get a Free Quote
          </Button>
          <WhatsAppButton topic="packaging design" label="WhatsApp" variant="secondary" />
        </div>
      </div>
      <CurvedSlider items={sliderItems} />
    </section>
  );
}

import Image from "next/image";
import { restaurant } from "@/lib/restaurant";

export default function Hero() {
  return (
    <section className="overflow-hidden bg-espresso text-cream">
      <div className="mx-auto grid min-h-[85svh] max-w-7xl items-center gap-12 px-6 py-12 md:grid-cols-2 md:px-16 md:py-16">
        <div className="max-w-xl">
          <h1 className="font-display text-4xl font-extrabold leading-tight md:text-6xl">
            Good food, your way
          </h1>
          <p lang="ne" className="mt-4 text-xl text-gold">
            स्वादिलो खाना, आफ्नै तरिकाले
          </p>
          <p className="mt-4 max-w-md text-lg text-cream/85">
            Visit us in Nilkantha for dine-in, drive-through, or delivery.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={restaurant.whatsappUrl}
              className="rounded-full bg-gold px-6 py-3 font-semibold text-espresso transition-colors hover:bg-gold/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              target="_blank"
              rel="noopener noreferrer"
            >
              Message us on WhatsApp
            </a>
            <a
              href={restaurant.mapsUrl}
              className="rounded-full border border-cream/70 px-6 py-3 transition-colors hover:bg-cream/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              target="_blank"
              rel="noopener noreferrer"
            >
              Get directions
            </a>
          </div>
          <p className="mt-10 text-sm text-cream/70">
            Closes at {restaurant.closingTime}
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-xl md:justify-self-end">
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-[2rem] border border-gold/40"
          />
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] border border-gold/30 shadow-2xl">
            <Image
              src="/food/momo.jpg"
              alt="Steamed Nepali momos served with dipping sauce"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-[center_68%]"
            />
          </div>
          <div className="absolute bottom-5 left-5 rounded-xl bg-gold px-5 py-3 text-espresso shadow-lg">
            <p className="font-display text-sm font-bold">Fizi Food and Restaurant</p>
            <p className="text-sm">Visit us in Nilkantha</p>
          </div>
        </div>
      </div>
    </section>
  );
}

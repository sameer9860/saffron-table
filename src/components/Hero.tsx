import Image from "next/image";

const whatsapp =
  "https://wa.me/9779800000000?text=" +
  encodeURIComponent("Namaste! I want to reserve a table.");

export default function Hero() {
  return (
    <section className="overflow-hidden bg-espresso text-cream">
      <div className="mx-auto grid min-h-[85svh] max-w-7xl items-center gap-12 px-6 py-12 md:grid-cols-2 md:px-16 md:py-16">
        <div className="max-w-xl">
          <h1 className="font-display text-4xl font-extrabold leading-tight md:text-6xl">
            Dinner worth staying for
          </h1>
          <p lang="ne" className="mt-4 text-xl text-gold">
            स्वादिलो खाना, आफ्नोपनको साथ
          </p>
          <p className="mt-4 max-w-md text-lg text-cream/85">
            Nepali favourites and modern plates, served warm.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={whatsapp}
              className="rounded-full bg-gold px-6 py-3 font-semibold text-espresso transition-colors hover:bg-gold/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              target="_blank"
              rel="noopener noreferrer"
            >
              Reserve on WhatsApp
            </a>
            <a
              href="#menu"
              className="rounded-full border border-cream/70 px-6 py-3 transition-colors hover:bg-cream/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              See the menu
            </a>
          </div>
          <p className="mt-10 text-sm text-cream/70">
            Open daily, 10 am to 9 pm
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
            <p className="font-display text-sm font-bold">Made fresh daily</p>
            <p className="text-sm">A little taste of Nepal</p>
          </div>
        </div>
      </div>
    </section>
  );
}

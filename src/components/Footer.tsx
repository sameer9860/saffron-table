import { cacheLife } from "next/cache";
import { restaurant } from "@/lib/restaurant";

const linkClass =
  "transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold";

async function getCopyrightYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export default async function Footer() {
  const copyrightYear = await getCopyrightYear();

  return (
    <footer className="bg-espresso text-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 sm:grid-cols-2 md:px-16 lg:grid-cols-4">
        <div>
          <a href="#" className="font-display text-xl font-bold text-gold">
            {restaurant.name}
          </a>
          <p className="mt-4 max-w-xs text-sm leading-6 text-cream/75">
            Good food and convenient service in Nilkantha.
          </p>
        </div>

        <div>
          <h2 className="font-display text-lg font-bold">Services</h2>
          <ul className="mt-4 space-y-3 text-sm text-cream/75">
            {restaurant.services.map((service) => (
              <li key={service}><a href="#contact" className={linkClass}>{service}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-lg font-bold">Quick Links</h2>
          <ul className="mt-4 space-y-3 text-sm text-cream/75">
            <li><a href="#story" className={linkClass}>Our story</a></li>
            <li><a href="#menu" className={linkClass}>Our menu</a></li>
            <li><a href="#gallery" className={linkClass}>Gallery</a></li>
            <li><a href="#contact" className={linkClass}>Contact</a></li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-lg font-bold">Contact Us</h2>
          <address className="mt-4 space-y-3 text-sm not-italic text-cream/75">
            <p>
              <a href={restaurant.mapsUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                {restaurant.location}
              </a>
            </p>
            <p>Closes at {restaurant.closingTime}</p>
            <p>
              <a
                href={restaurant.phoneLink}
                className={linkClass}
              >
                Call: {restaurant.phone}
              </a>
            </p>
            <p>
              <a
                href={restaurant.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                Message us on WhatsApp
              </a>
            </p>
          </address>
        </div>
      </div>
      <div className="border-t border-cream/15 px-6 py-5 text-center text-xs text-cream/60">
        <div className="mx-auto grid max-w-7xl gap-2 md:grid-cols-2 md:items-center md:px-10 md:text-left">
          <p>Copyright © {copyrightYear} {restaurant.name}. All rights reserved.</p>
          <p className="md:text-right">
            Developed by{" "}
            <a
              href="https://samirkhatiwada.com.np/"
              target="_blank"
              rel="noopener noreferrer"
              className={`${linkClass} text-gold`}
            >
              Samir Khatiwada
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

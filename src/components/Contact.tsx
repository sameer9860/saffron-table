"use client";
import { restaurant } from "@/lib/restaurant";

export default function Contact() {
  function reserve(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const message = `Namaste! I want to reserve a table.
Name: ${data.get("name")}
Date: ${data.get("date")}
Time: ${data.get("time")}
Guests: ${data.get("guests")}`;
    window.open(
      `${restaurant.whatsappUrl}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  const field = "mt-1 w-full rounded-lg border border-espresso/40 bg-white p-3";

  return (
    <section id="contact" className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-2 md:px-16">
      <div>
        <h2 className="font-display text-3xl font-extrabold">Visit us</h2>
        <p className="mt-4">
          <a href={restaurant.mapsUrl} target="_blank" rel="noopener noreferrer" className="underline">
            {restaurant.location}
          </a>
        </p>
        <p className="mt-2">Closes at {restaurant.closingTime}</p>
        <p className="mt-2">{restaurant.services.join(" · ")}</p>
        <p className="mt-2">
          <a href={restaurant.phoneLink} className="underline">{restaurant.phone}</a>
        </p>
        <iframe
          title={`Map of ${restaurant.location}`}
          src={restaurant.mapsEmbedUrl}
          className="mt-4 h-110 w-full rounded-lg border-0 md:h-80"
          loading="lazy"
        />
      </div>

      <form onSubmit={reserve} className="space-y-4">
        <h2 className="font-display text-3xl font-extrabold">Request a reservation</h2>
        <label className="block">Name
          <input name="name" required className={field} />
        </label>
        <label className="block">Date
          <input name="date" type="date" required className={field} />
        </label>
        <label className="block">Time
          <input name="time" type="time" max="22:00" required className={field} />
        </label>
        <label className="block">Guests
          <input name="guests" type="number" min="1" max="20" required className={field} />
        </label>
        <button className="w-full rounded-full bg-espresso px-6 py-3 font-semibold text-cream">
          Send request on WhatsApp
        </button>
      </form>
    </section>
  );
}
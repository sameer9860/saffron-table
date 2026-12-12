"use client";

const phone = "9779860586914"; 

export default function Contact() {
  function reserve(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const message = `Namaste! I want to reserve a table.
Name: ${data.get("name")}
Date: ${data.get("date")}
Time: ${data.get("time")}
Guests: ${data.get("guests")}`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, "_blank");
  }

  const field = "mt-1 w-full rounded-lg border border-espresso/40 bg-white p-3";

  return (
    <section id="contact" className="mx-auto grid max-w-4xl gap-10 px-6 py-16 md:grid-cols-2">
      <div>
        <h2 className="font-display text-3xl font-extrabold">Visit us</h2>
        <p className="mt-4">Kathmandu (sample location)</p>
        <p>Open daily, 10 am to 9 pm (sample hours)</p>
        <iframe
          title="Map of Kathmandu"
          src="https://www.google.com/maps?q=Kathmandu&output=embed"
          className="mt-4 h-64 w-full rounded-lg border-0"
          loading="lazy"
        />
      </div>

      <form onSubmit={reserve} className="space-y-4">
        <h2 className="font-display text-3xl font-extrabold">Reserve a table</h2>
        <label className="block">Name
          <input name="name" required className={field} />
        </label>
        <label className="block">Date
          <input name="date" type="date" required className={field} />
        </label>
        <label className="block">Time
          <input name="time" type="time" min="10:00" max="21:00" required className={field} />
        </label>
        <label className="block">Guests
          <input name="guests" type="number" min="1" max="20" required className={field} />
        </label>
        <button className="w-full rounded-full bg-espresso px-6 py-3 font-semibold text-cream">
          Send on WhatsApp
        </button>
      </form>
    </section>
  );
}
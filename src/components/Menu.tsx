"use client";
import { useState } from "react";

const menu = {
  Starters: [
    { name: "Chicken Momo", ne: "चिकन मम", price: 220 },
    { name: "Chicken Choila", ne: "चिकन छोइला", price: 320 },
  ],
  Mains: [
    { name: "Thakali Khana Set", ne: "थकाली खाना सेट", price: 450 },
    { name: "Veg Chowmein", ne: "भेज चाउमिन", price: 180 },
  ],
  Drinks: [
    { name: "Masala Tea", ne: "मसला चिया", price: 60 },
    { name: "Sweet Lassi", ne: "गुलियो लस्सी", price: 150 },
  ],
};

type Category = keyof typeof menu;

export default function Menu() {
  const [active, setActive] = useState<Category>("Starters");

  return (
    <section id="menu" className="mx-auto max-w-7xl px-6 py-16 md:px-16">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:items-start">
        <div>
          <h2 className="font-display text-3xl font-extrabold">Our menu</h2>

          <div className="mt-6 flex flex-wrap gap-3">
            {(Object.keys(menu) as Category[]).map((category) => (
              <button
                key={category}
                onClick={() => setActive(category)}
                aria-pressed={active === category}
                className={`rounded-full border border-espresso px-4 py-2 ${
                  active === category ? "bg-espresso text-cream" : ""
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <ul className="divide-y divide-gold/40 lg:grid lg:grid-cols-2 lg:gap-6 lg:divide-y-0">
          {menu[active].map((dish) => (
            <li
              key={dish.name}
              className="flex justify-between gap-4 py-4 lg:rounded-xl lg:border lg:border-gold/30 lg:bg-white/50 lg:p-5"
            >
              <div>
                <p className="font-semibold">{dish.name}</p>
                <p lang="ne">{dish.ne}</p>
              </div>
              <p className="whitespace-nowrap">Rs. {dish.price}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
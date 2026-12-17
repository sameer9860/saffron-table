"use client";
import { useState } from "react";
import { restaurant } from "@/lib/restaurant";

const links = ["story", "menu", "gallery", "contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-10 bg-espresso text-cream">
      <nav aria-label="Main navigation" className="flex flex-wrap items-center justify-between px-6 py-4 md:px-16">
        <a href="#" className="font-display text-xl text-gold">{restaurant.name}</a>
        <button
          type="button"
          className="rounded p-2 text-gold hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold md:hidden"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen(!open)}
        >
          <svg
            aria-hidden="true"
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
        <ul
          id="primary-navigation"
          className={`${open ? "flex" : "hidden"} w-full flex-col border-t border-cream/20 pt-3 md:flex md:w-auto md:flex-row md:gap-6 md:border-0 md:pt-0`}
        >
          {links.map((link) => (
            <li key={link}>
              <a href={`#${link}`} onClick={() => setOpen(false)} className="block py-2 capitalize">
                {link}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
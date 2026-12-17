import { restaurant } from "@/lib/restaurant";

export default function Story() {
  return (
    <section
      id="story"
      className="mx-auto grid max-w-7xl gap-6 px-6 py-16 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:items-start md:px-16"
    >
      <h2 className="font-display text-3xl font-extrabold">Our story</h2>
      <p className="text-lg md:max-w-3xl">
        {restaurant.name} welcomes guests in Nilkantha, with dine-in,
        drive-through, and delivery options.
      </p>
    </section>
  );
}
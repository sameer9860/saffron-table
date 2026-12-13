import Image from "next/image";

const photos = [
  { file: "momo", alt: "Plate of momo" },
  { file: "choila", alt: "Chicken choila" },
  { file: "thakali", alt: "Thakali khana set" },
  { file: "chowmein", alt: "Vegetable chowmein" },
  { file: "tea", alt: "Cup of masala tea" },
  { file: "lassi", alt: "Glass of lassi" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="mx-auto max-w-7xl px-6 py-16 md:px-16">
      <h2 className="font-display text-3xl font-extrabold">From our kitchen</h2>
      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        {photos.map((photo) => (
          <div key={photo.file} className="relative aspect-square overflow-hidden rounded-lg">
            <Image
              src={`/food/${photo.file}.jpg`}
              alt={photo.alt}
              fill
              sizes="(min-width: 768px) 33vw, 50vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import sourdough from "@/assets/sourdough.jpg";
import croissants from "@/assets/croissants.jpg";
import cake from "@/assets/cake.jpg";
import pastries from "@/assets/pastries.jpg";
import coffee from "@/assets/coffee.jpg";
import sandwich from "@/assets/sandwich.jpg";
import bakeryInterior from "@/assets/bakery-interior.jpg";
import breakfast from "@/assets/breakfast.jpg";
import { X } from "lucide-react";

const galleryImages = [
  { src: sourdough, alt: "Sourdough bread", span: "col-span-1 row-span-1" },
  { src: bakeryInterior, alt: "Bakery interior", span: "col-span-2 row-span-1" },
  { src: croissants, alt: "Fresh croissants", span: "col-span-1 row-span-1" },
  { src: cake, alt: "Chocolate cake", span: "col-span-1 row-span-1" },
  { src: coffee, alt: "Specialty coffee", span: "col-span-1 row-span-1" },
  { src: pastries, alt: "French pastries", span: "col-span-1 row-span-1" },
  { src: breakfast, alt: "Breakfast spread", span: "col-span-1 row-span-1" },
  { src: sandwich, alt: "Gourmet sandwich", span: "col-span-1 row-span-1" },
];

const GallerySection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <section id="gallery" className="py-24 md:py-32 bg-warm-cream">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-body text-sm uppercase tracking-[0.2em] text-accent mb-4">@emmerbakery</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
            From Our <span className="italic text-accent">Kitchen</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`${img.span} relative overflow-hidden rounded-xl cursor-pointer group`}
              onClick={() => setLightbox(i)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-48 md:h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-espresso/0 group-hover:bg-espresso/30 transition-all duration-500 flex items-center justify-center">
                <span className="font-body text-sm uppercase tracking-wider text-warm-cream opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  View
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="https://www.instagram.com/emmerbakery/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-body text-sm uppercase tracking-wider text-accent hover:text-foreground transition-colors duration-300"
          >
            Follow us on Instagram →
          </a>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-espresso/90 backdrop-blur-sm flex items-center justify-center p-6"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-6 right-6 text-warm-cream hover:text-golden transition-colors"
            onClick={() => setLightbox(null)}
          >
            <X className="w-8 h-8" />
          </button>
          <img
            src={galleryImages[lightbox].src}
            alt={galleryImages[lightbox].alt}
            className="max-w-full max-h-[85vh] object-contain rounded-xl"
          />
        </motion.div>
      )}
    </section>
  );
};

export default GallerySection;

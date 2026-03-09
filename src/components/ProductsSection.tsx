import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import sourdough from "@/assets/sourdough.jpg";
import croissants from "@/assets/croissants.jpg";
import cake from "@/assets/cake.jpg";
import pastries from "@/assets/pastries.jpg";
import sandwich from "@/assets/sandwich.jpg";
import coffee from "@/assets/coffee.jpg";

const products = [
  { name: "Sourdough Breads", desc: "Slow-fermented with our 10-year-old starter culture", image: sourdough },
  { name: "Butter Croissants", desc: "72-hour laminated dough, baked golden every morning", image: croissants },
  { name: "Artisan Cakes", desc: "Handcrafted celebration cakes with seasonal flavours", image: cake },
  { name: "French Pastries", desc: "Macarons, éclairs, tarts — a Parisian dream in Pune", image: pastries },
  { name: "Gourmet Sandwiches", desc: "Fresh ingredients on our house-baked artisan bread", image: sandwich },
  { name: "Specialty Coffee", desc: "Single-origin beans, expertly brewed by our baristas", image: coffee },
];

const ProductCard = ({ product, index }: { product: typeof products[0]; index: number }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group cursor-pointer"
    >
      <div className="relative overflow-hidden rounded-2xl mb-5 shadow-soft">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-72 md:h-80 object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
          <p className="font-body text-sm text-warm-cream/80">{product.desc}</p>
        </div>
      </div>
      <h3 className="font-display text-xl font-semibold text-foreground group-hover:text-accent transition-colors duration-300">
        {product.name}
      </h3>
      <p className="font-body text-sm text-muted-foreground mt-1">{product.desc}</p>
    </motion.div>
  );
};

const ProductsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="products" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-body text-sm uppercase tracking-[0.2em] text-accent mb-4">Our Creations</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
            Signature <span className="italic text-accent">Products</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, i) => (
            <ProductCard key={product.name} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;

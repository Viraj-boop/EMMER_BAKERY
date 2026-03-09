import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import bakeryInterior from "@/assets/bakery-interior.jpg";

const CinematicSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative h-[60vh] md:h-[70vh] overflow-hidden" ref={ref}>
      <div className="absolute inset-0">
        <img
          src={bakeryInterior}
          alt="Emmer Bakery craftsmanship"
          className="w-full h-full object-cover"
          style={{ transform: "scale(1.1)" }}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-espresso/60" />
      </div>

      <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <p className="font-body text-sm uppercase tracking-[0.3em] text-golden mb-6">The Art of Baking</p>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-warm-cream leading-tight mb-6">
            Every Loaf Tells
            <br />
            <span className="italic font-normal">a Story</span>
          </h2>
          <p className="font-body text-lg text-warm-cream/70 max-w-xl mx-auto leading-relaxed">
            From the first fold of dough at dawn to the final golden crust — our bakers pour their heart into every creation. This is not just bread; this is craft.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default CinematicSection;

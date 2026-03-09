import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import bakerHands from "@/assets/baker-hands.jpg";

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 md:py-32 bg-warm-cream overflow-hidden">
      <div className="container mx-auto px-6" ref={ref}>
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-2xl shadow-elevated">
              <img
                src={bakerHands}
                alt="Baker kneading artisan dough"
                className="w-full h-[500px] object-cover"
                loading="lazy"
              />
            </div>
            {/* Floating accent */}
            <div className="absolute -bottom-6 -right-6 bg-accent text-accent-foreground rounded-2xl p-6 shadow-warm hidden md:block">
              <p className="font-display text-3xl font-bold">10+</p>
              <p className="font-body text-sm uppercase tracking-wider">Years of Craft</p>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="font-body text-sm uppercase tracking-[0.2em] text-accent mb-4">Our Story</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              Baked with Passion,
              <br />
              <span className="italic text-accent">Served with Love</span>
            </h2>
            <div className="space-y-4 font-body text-muted-foreground leading-relaxed">
              <p>
                At Emmer Bakery, we believe that great bread starts with great ingredients. Our artisan bakers rise before dawn to craft each loaf using time-honoured techniques — from slow-fermented sourdough cultures to hand-laminated croissant dough.
              </p>
              <p>
                Named after the ancient emmer wheat, our bakery celebrates the heritage of grain and the art of slow baking. Every pastry, every cake, every cup of coffee is a testament to our commitment to quality and craftsmanship.
              </p>
              <p>
                We source locally, bake seasonally, and serve generously — because Pune deserves nothing less than the finest artisan baking experience.
              </p>
            </div>
            <div className="flex gap-8 mt-8 pt-8 border-t border-border">
              {[
                { label: "Fresh Daily", value: "100%" },
                { label: "Artisan Recipes", value: "50+" },
                { label: "Happy Customers", value: "10K+" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="font-body text-xs uppercase tracking-wider text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

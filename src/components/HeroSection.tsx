import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import heroBg from "@/assets/hero-bakery.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Emmer Bakery interior with freshly baked bread"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-espresso/70 via-espresso/50 to-espresso/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-body text-sm md:text-base uppercase tracking-[0.3em] text-warm-cream/80 mb-6"
        >
          North Main Road, Pune
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-warm-cream leading-tight mb-6"
        >
          Artisan Baking
          <br />
          <span className="italic font-normal text-golden">at Emmer</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="font-body text-lg md:text-xl text-warm-cream/70 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Handcrafted sourdough, flaky croissants, and rich coffee — baked fresh every morning with love and tradition.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#menu"
            className="bg-accent text-accent-foreground px-8 py-4 rounded-full font-body text-sm font-bold uppercase tracking-wider hover:bg-golden transition-all duration-300 hover:scale-105"
          >
            View Menu
          </a>
          <a
            href="#location"
            className="border-2 border-warm-cream/40 text-warm-cream px-8 py-4 rounded-full font-body text-sm font-bold uppercase tracking-wider hover:bg-warm-cream/10 transition-all duration-300 hover:scale-105"
          >
            Visit Us
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown className="w-6 h-6 text-warm-cream/50" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;

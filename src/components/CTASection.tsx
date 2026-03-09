import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MessageCircle, Phone } from "lucide-react";

const CTASection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 md:py-32 bg-espresso relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-golden/5 rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-6 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="font-body text-sm uppercase tracking-[0.3em] text-golden mb-6">
            Ready to Indulge?
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-warm-cream mb-6 leading-tight">
            Order or Visit
            <br />
            <span className="italic font-normal text-golden">Today</span>
          </h2>
          <p className="font-body text-lg text-warm-cream/60 mb-10 leading-relaxed">
            Whether you're craving fresh sourdough or a custom celebration cake, we're just a call or message away.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/919876543210?text=Hi%20Emmer%20Bakery!%20I'd%20like%20to%20place%20an%20order."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-[#25D366] text-warm-cream px-8 py-4 rounded-full font-body text-sm font-bold uppercase tracking-wider hover:brightness-110 transition-all duration-300 hover:scale-105"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Order
            </a>
            <a
              href="tel:+919876543210"
              className="flex items-center justify-center gap-3 border-2 border-warm-cream/30 text-warm-cream px-8 py-4 rounded-full font-body text-sm font-bold uppercase tracking-wider hover:bg-warm-cream/10 transition-all duration-300 hover:scale-105"
            >
              <Phone className="w-5 h-5" />
              Call Now
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;

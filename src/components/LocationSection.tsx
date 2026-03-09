import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Clock, Phone as PhoneIcon } from "lucide-react";

const LocationSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="location" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-body text-sm uppercase tracking-[0.2em] text-accent mb-4">Find Us</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
            Visit <span className="italic text-accent">Emmer</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden shadow-elevated h-[400px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.0!2d73.9!3d18.53!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDMxJzQ4LjAiTiA3M8KwNTQnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Emmer Bakery Location"
            />
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h4 className="font-display text-lg font-semibold text-foreground mb-1">Address</h4>
                <p className="font-body text-muted-foreground">
                  North Main Road, Koregaon Park,
                  <br />
                  Pune, Maharashtra 411001
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h4 className="font-display text-lg font-semibold text-foreground mb-1">Opening Hours</h4>
                <div className="font-body text-muted-foreground space-y-1">
                  <p>Monday – Friday: 7:00 AM – 9:00 PM</p>
                  <p>Saturday – Sunday: 7:00 AM – 10:00 PM</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                <PhoneIcon className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h4 className="font-display text-lg font-semibold text-foreground mb-1">Contact</h4>
                <div className="font-body text-muted-foreground space-y-1">
                  <p>Phone: +91 98765 43210</p>
                  <p>Email: hello@emmerbakery.com</p>
                </div>
              </div>
            </div>

            <a
              href="https://maps.google.com/?q=North+Main+Road+Koregaon+Park+Pune"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-primary text-primary-foreground px-8 py-4 rounded-full font-body text-sm font-bold uppercase tracking-wider hover:bg-accent transition-colors duration-300"
            >
              Get Directions
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;

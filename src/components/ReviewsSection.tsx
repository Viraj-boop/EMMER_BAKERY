import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const reviews = [
  {
    name: "Priya Sharma",
    rating: 5,
    text: "The best sourdough in Pune, hands down! The croissants are incredibly flaky and buttery. Emmer Bakery has become our weekend ritual.",
    date: "2 weeks ago",
  },
  {
    name: "Rahul Deshmukh",
    rating: 5,
    text: "Incredible ambience and even better food. Their chocolate cake is to die for. The coffee is also exceptional — single origin and perfectly brewed.",
    date: "1 month ago",
  },
  {
    name: "Ananya Kulkarni",
    rating: 5,
    text: "Finally, a bakery in Pune that does European-style bread right! The olive focaccia and almond croissant are my absolute favorites.",
    date: "3 weeks ago",
  },
  {
    name: "Vikram Patel",
    rating: 5,
    text: "Ordered a birthday cake from Emmer and it was stunning — both visually and in taste. The whole family loved it. Will definitely order again!",
    date: "1 week ago",
  },
  {
    name: "Sneha Joshi",
    rating: 5,
    text: "The breakfast here is unmatched. Avocado toast on their sourdough with a flat white is the perfect start to any morning. Love this place!",
    date: "5 days ago",
  },
];

const ReviewsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % reviews.length);
  const prev = () => setCurrent((c) => (c - 1 + reviews.length) % reviews.length);

  return (
    <section id="reviews" className="py-24 md:py-32 bg-warm-beige">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-body text-sm uppercase tracking-[0.2em] text-accent mb-4">What People Say</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
            Customer <span className="italic text-accent">Love</span>
          </h2>
        </motion.div>

        <div className="max-w-2xl mx-auto relative">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.4 }}
            className="bg-background rounded-2xl p-8 md:p-12 shadow-elevated text-center"
          >
            <div className="flex justify-center gap-1 mb-6">
              {Array.from({ length: reviews[current].rating }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-golden text-golden" />
              ))}
            </div>
            <p className="font-body text-lg md:text-xl text-foreground leading-relaxed mb-8 italic">
              "{reviews[current].text}"
            </p>
            <p className="font-display text-lg font-semibold text-foreground">{reviews[current].name}</p>
            <p className="font-body text-sm text-muted-foreground">{reviews[current].date}</p>
          </motion.div>

          {/* Nav arrows */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full bg-background shadow-soft flex items-center justify-center hover:bg-secondary transition-colors"
              aria-label="Previous review"
            >
              <ChevronLeft className="w-5 h-5 text-foreground" />
            </button>
            <div className="flex items-center gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    i === current ? "bg-accent w-6" : "bg-border"
                  }`}
                  aria-label={`Go to review ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-12 h-12 rounded-full bg-background shadow-soft flex items-center justify-center hover:bg-secondary transition-colors"
              aria-label="Next review"
            >
              <ChevronRight className="w-5 h-5 text-foreground" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;

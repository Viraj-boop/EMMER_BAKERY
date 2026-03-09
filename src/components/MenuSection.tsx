import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const categories = ["Breads", "Pastries", "Cakes", "Coffee", "Breakfast"];

const menuItems: Record<string, { name: string; price: string; desc: string }[]> = {
  Breads: [
    { name: "Classic Sourdough", price: "₹280", desc: "Wild yeast, 48-hour ferment" },
    { name: "Multigrain Loaf", price: "₹250", desc: "Seeds, oats, and whole grains" },
    { name: "Olive Rosemary Focaccia", price: "₹320", desc: "Italian herbs, extra virgin olive oil" },
    { name: "Rye Country Bread", price: "₹300", desc: "Dark rye flour, caraway seeds" },
    { name: "Baguette", price: "₹180", desc: "French-style, crispy crust" },
  ],
  Pastries: [
    { name: "Butter Croissant", price: "₹160", desc: "72-hour laminated French butter" },
    { name: "Pain au Chocolat", price: "₹180", desc: "Dark chocolate batons" },
    { name: "Almond Croissant", price: "₹200", desc: "Frangipane filled, toasted almonds" },
    { name: "Danish Pastry", price: "₹190", desc: "Seasonal fruit compote" },
    { name: "Cinnamon Roll", price: "₹170", desc: "Cream cheese frosting" },
  ],
  Cakes: [
    { name: "Chocolate Ganache Cake", price: "₹1,800", desc: "Rich Belgian chocolate layers" },
    { name: "Lemon Berry Cake", price: "₹1,600", desc: "Fresh berries, lemon curd" },
    { name: "Carrot Walnut Cake", price: "₹1,400", desc: "Cream cheese frosting" },
    { name: "Red Velvet", price: "₹1,700", desc: "Classic with cream cheese" },
    { name: "Tiramisu Cake", price: "₹1,900", desc: "Espresso-soaked layers" },
  ],
  Coffee: [
    { name: "Espresso", price: "₹150", desc: "Double shot, single origin" },
    { name: "Cappuccino", price: "₹200", desc: "Steamed milk, velvety foam" },
    { name: "Flat White", price: "₹220", desc: "Smooth and creamy" },
    { name: "Cold Brew", price: "₹250", desc: "24-hour steeped, served over ice" },
    { name: "Matcha Latte", price: "₹280", desc: "Ceremonial grade Japanese matcha" },
  ],
  Breakfast: [
    { name: "Avocado Toast", price: "₹320", desc: "Sourdough, poached egg, microgreens" },
    { name: "Eggs Benedict", price: "₹380", desc: "Hollandaise, English muffin" },
    { name: "Granola Bowl", price: "₹280", desc: "Greek yogurt, seasonal fruits, honey" },
    { name: "French Toast", price: "₹300", desc: "Brioche, maple syrup, berries" },
    { name: "Baker's Breakfast", price: "₹450", desc: "Eggs, toast, croissant, coffee" },
  ],
};

const MenuSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [active, setActive] = useState("Breads");

  return (
    <section id="menu" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-body text-sm uppercase tracking-[0.2em] text-accent mb-4">What We Offer</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
            Our <span className="italic text-accent">Menu</span>
          </h2>
        </motion.div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`font-body text-sm uppercase tracking-wider px-6 py-2.5 rounded-full transition-all duration-300 ${
                active === cat
                  ? "bg-primary text-primary-foreground shadow-warm"
                  : "bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu items */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="max-w-2xl mx-auto"
        >
          {menuItems[active].map((item, i) => (
            <div
              key={item.name}
              className={`flex items-baseline justify-between py-5 ${
                i < menuItems[active].length - 1 ? "border-b border-border" : ""
              }`}
            >
              <div className="flex-1">
                <h4 className="font-display text-lg font-semibold text-foreground">{item.name}</h4>
                <p className="font-body text-sm text-muted-foreground mt-0.5">{item.desc}</p>
              </div>
              <span className="font-display text-lg font-bold text-accent ml-4 whitespace-nowrap">{item.price}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default MenuSection;

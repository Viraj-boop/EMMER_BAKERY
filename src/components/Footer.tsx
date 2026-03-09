import { Instagram, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-chocolate py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-display text-2xl font-bold text-warm-cream mb-4">
              Emmer<span className="text-golden">.</span>
            </h3>
            <p className="font-body text-warm-cream/60 text-sm leading-relaxed">
              Artisan bakery & café on North Main Road, Pune. Handcrafted sourdough, pastries, and specialty coffee — baked fresh daily.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-sm uppercase tracking-wider text-golden mb-4">Quick Links</h4>
            <div className="space-y-2">
              {["About", "Products", "Menu", "Gallery", "Reviews", "Visit"].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="block font-body text-sm text-warm-cream/60 hover:text-warm-cream transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-sm uppercase tracking-wider text-golden mb-4">Get in Touch</h4>
            <div className="space-y-3">
              <a href="tel:+919876543210" className="flex items-center gap-3 font-body text-sm text-warm-cream/60 hover:text-warm-cream transition-colors">
                <Phone className="w-4 h-4" /> +91 98765 43210
              </a>
              <a href="mailto:hello@emmerbakery.com" className="flex items-center gap-3 font-body text-sm text-warm-cream/60 hover:text-warm-cream transition-colors">
                <Mail className="w-4 h-4" /> hello@emmerbakery.com
              </a>
              <p className="flex items-center gap-3 font-body text-sm text-warm-cream/60">
                <MapPin className="w-4 h-4" /> North Main Road, Pune
              </p>
              <a
                href="https://www.instagram.com/emmerbakery/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 font-body text-sm text-warm-cream/60 hover:text-warm-cream transition-colors"
              >
                <Instagram className="w-4 h-4" /> @emmerbakery
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-warm-cream/10 pt-8 text-center">
          <p className="font-body text-xs text-warm-cream/40">
            © {new Date().getFullYear()} Emmer Bakery. All rights reserved. Baked with ❤️ in Pune.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import { Phone, Truck } from "lucide-react";
import { motion } from "framer-motion";

export default function CTASection() {
  return (
    <section className="py-20 bg-primary relative overflow-hidden">
      <div className="absolute top-10 right-10 animate-float opacity-10">
        <Truck className="w-32 h-32 text-primary-foreground" />
      </div>
      <div className="absolute bottom-10 left-10 w-24 h-24 rounded-full bg-accent/10 animate-float" style={{ animationDelay: "1.5s" }} />

      <div className="container mx-auto px-4 relative text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary-foreground mb-4">
            Need a Tow Truck Right Now?
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto">
            Call Sam's N Son for fast roadside assistance in Wayne County and surrounding areas.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:3139996070"
              className="inline-flex items-center justify-center gap-2 bg-accent text-accent-foreground px-8 py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-all hover:scale-105"
            >
              <Phone className="w-5 h-5" />
              Call Now
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground px-8 py-4 rounded-xl font-bold text-lg hover:bg-primary-foreground/20 transition-all"
            >
              Request Service
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

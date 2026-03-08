import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

const areas = ["Dearborn Heights", "Detroit", "Wayne County", "Michigan"];

export default function ServiceAreaSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">Coverage</span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mt-2">
            Service Area
          </h2>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {areas.map((a, i) => (
            <motion.div
              key={a}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-2 bg-card shadow-card rounded-full px-6 py-3"
            >
              <MapPin className="w-4 h-4 text-accent" />
              <span className="font-medium text-foreground">{a}</span>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <a
            href="https://www.google.com/maps/dir/?api=1&destination=4970+S+Beech+Daly+St+Dearborn+Heights+MI+48125"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition-all"
          >
            <MapPin className="w-4 h-4" />
            Get Directions
          </a>
        </div>
      </div>
    </section>
  );
}

import { Phone, MapPin, ChevronDown, Truck } from "lucide-react";
import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";

export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-hero-overlay" />

      {/* Floating shapes */}
      <div className="absolute top-20 right-10 w-20 h-20 rounded-full bg-accent/10 animate-float" />
      <div className="absolute bottom-40 left-10 w-14 h-14 rounded-full bg-accent/10 animate-float" style={{ animationDelay: "1s" }} />

      <div className="relative container mx-auto px-4 pt-24 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center gap-2 bg-accent/20 backdrop-blur-sm border border-accent/30 rounded-full px-4 py-1.5 mb-6"
          >
            <Truck className="w-4 h-4 text-accent" />
            <span className="text-accent-foreground text-sm font-medium">24/7 Emergency Service</span>
          </motion.div>

          <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-tight mb-6">
            24 Hour Towing &{" "}
            <span className="text-accent">Roadside Assistance</span>{" "}
            in Wayne County
          </h1>

          <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-2xl">
            Fast, reliable towing and auto repair services in Dearborn Heights and surrounding Michigan areas.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="tel:3139996070"
              className="inline-flex items-center justify-center gap-2 bg-accent text-accent-foreground px-8 py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-all hover:scale-105 animate-pulse-glow"
            >
              <Phone className="w-5 h-5" />
              Call Now
            </a>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=4970+S+Beech+Daly+St+Dearborn+Heights+MI+48125"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 text-primary-foreground px-8 py-4 rounded-xl font-bold text-lg hover:bg-primary-foreground/20 transition-all"
            >
              <MapPin className="w-5 h-5" />
              Get Directions
            </a>
          </div>
        </motion.div>

        {/* Floating tow truck icon */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="hidden lg:block absolute right-8 bottom-32 animate-float"
        >
          <Truck className="w-16 h-16 text-accent/60" />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-primary-foreground/60 text-xs font-medium">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown className="w-5 h-5 text-primary-foreground/60" />
        </motion.div>
      </div>
    </section>
  );
}

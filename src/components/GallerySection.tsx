import { motion } from "framer-motion";
import towTruck1 from "@/assets/tow-truck-1.jpg";
import shopExterior from "@/assets/shop-exterior.jpg";
import shopInterior1 from "@/assets/shop-interior-1.jpg";
import shopInterior2 from "@/assets/shop-interior-2.jpg";
import flatbed from "@/assets/flatbed.jpg";
import autoRepair from "@/assets/auto-repair.jpg";
import heroBg from "@/assets/hero-bg.jpg";
import roadsideAssist from "@/assets/roadside-assist.jpg";

const images = [
  { src: towTruck1, alt: "Sam's N Son tow truck" },
  { src: shopExterior, alt: "Shop exterior" },
  { src: shopInterior1, alt: "Shop interior" },
  { src: shopInterior2, alt: "Front desk" },
  { src: flatbed, alt: "Flatbed tow truck" },
  { src: autoRepair, alt: "Auto repair" },
  { src: heroBg, alt: "Towing service" },
  { src: roadsideAssist, alt: "Roadside assistance" },
];

export default function GallerySection() {
  return (
    <section id="gallery" className="py-20 bg-section-light">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">Gallery</span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mt-2">
            Our Work
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className={`group rounded-xl overflow-hidden cursor-pointer ${
                i === 0 || i === 5 ? "md:col-span-2 md:row-span-2" : ""
              }`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

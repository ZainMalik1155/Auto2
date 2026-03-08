import { motion } from "framer-motion";
import { Truck, LifeBuoy, Zap, KeyRound, CircleDot, Wrench } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import roadsideAssist from "@/assets/roadside-assist.jpg";
import jumpStart from "@/assets/jump-start.jpg";
import lockout from "@/assets/lockout.jpg";
import tireChange from "@/assets/tire-change.jpg";
import autoRepair from "@/assets/auto-repair.jpg";

const services = [
  {
    icon: Truck,
    title: "24 Hour Emergency Towing",
    desc: "Fast towing services anytime day or night. We respond quickly to get you and your vehicle to safety.",
    image: heroBg,
  },
  {
    icon: LifeBuoy,
    title: "Roadside Assistance",
    desc: "Comprehensive help for drivers stranded on the road, from fuel delivery to minor repairs.",
    image: roadsideAssist,
  },
  {
    icon: Zap,
    title: "Jump Start Service",
    desc: "Quick battery jump start when your vehicle won't start. Get back on the road fast.",
    image: jumpStart,
  },
  {
    icon: KeyRound,
    title: "Vehicle Lockout Service",
    desc: "Safe vehicle unlocking without damage. Our technicians use professional tools for all vehicle types.",
    image: lockout,
  },
  {
    icon: CircleDot,
    title: "Flat Tire Replacement",
    desc: "Replace flat tires quickly and safely. We carry the tools to get your spare on in no time.",
    image: tireChange,
  },
  {
    icon: Wrench,
    title: "Auto Repair Services",
    desc: "Professional vehicle repair services. From brakes to engines, our certified mechanics handle it all.",
    image: autoRepair,
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">What We Do</span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mt-2">
            Our Services
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={s.image}
                  alt={s.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-accent/10 transition-colors">
                  <s.icon className="w-6 h-6 text-primary group-hover:text-accent transition-colors" />
                </div>
                <h3 className="font-heading font-bold text-lg text-foreground mb-2">{s.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

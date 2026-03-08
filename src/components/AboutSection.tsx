import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import shopExterior from "@/assets/shop-exterior.jpg";
import ownerSam from "@/assets/owner-sam.jpg";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-section-light">
      <div className="container mx-auto px-4">
        {/* About */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">Who We Are</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">
              About Sam's N Son
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Sam's N Son 24 Hour Towing and Auto Repair is Wayne County's trusted towing, roadside assistance, and auto repair solution. Established in 2014, the company provides reliable services to drivers across Dearborn Heights and nearby areas.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Our technicians are industry certified and committed to delivering professional service quickly and efficiently.
            </p>
            <div className="space-y-3">
              {["Licensed & Insured", "Industry Certified Technicians", "Family Owned & Operated", "Fast Response Times"].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground font-medium">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden shadow-card"
          >
            <img src={shopExterior} alt="Sam's N Son shop exterior" className="w-full h-80 object-cover" />
          </motion.div>
        </div>

        {/* Our Story */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center mb-20"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">Our Story</span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">
            A Decade of Service
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Sam's N Son opened in 2014 to provide the Dearborn Heights area with high-quality towing and auto services. Our team is passionate about automobiles and customer service. Our longevity reflects our dedication to quality and reliability.
          </p>
        </motion.div>

        {/* Owner */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden shadow-card order-2 lg:order-1"
          >
            <img src={ownerSam} alt="Sam H. - Owner" className="w-full h-96 object-cover object-top" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">Leadership</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
              Meet the Owner
            </h2>
            <h3 className="font-heading text-xl text-primary font-semibold mb-4">Sam H.</h3>
            <p className="text-muted-foreground leading-relaxed">
              Sam has many years of experience in the automotive industry and takes pride in delivering exceptional service. He is dedicated to ensuring every customer receives fast and reliable help when they need it most.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

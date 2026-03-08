import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Do you provide 24 hour towing?",
    a: "Yes! Sam's N Son provides 24/7 emergency towing services throughout Wayne County, including Dearborn Heights, Detroit, and surrounding areas. Call us anytime at (313) 999-6070.",
  },
  {
    q: "How fast can a tow truck arrive?",
    a: "We pride ourselves on fast response times. In most cases, our tow trucks can arrive within 30 minutes of your call, depending on your location and current demand.",
  },
  {
    q: "Do you offer roadside assistance?",
    a: "Absolutely! We offer comprehensive roadside assistance including jump starts, lockout service, flat tire changes, fuel delivery, and more.",
  },
  {
    q: "What areas do you serve?",
    a: "We serve Dearborn Heights, Detroit, and the greater Wayne County area in Michigan. If you're unsure whether you're in our service area, give us a call and we'll let you know.",
  },
];

export default function FAQSection() {
  return (
    <section className="py-20 bg-section-light">
      <div className="container mx-auto px-4 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">FAQ</span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mt-2">
            Frequently Asked Questions
          </h2>
        </motion.div>

        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <AccordionItem value={`faq-${i}`} className="bg-card rounded-xl px-6 shadow-card border-none">
                <AccordionTrigger className="font-heading font-semibold text-foreground hover:text-primary hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            </motion.div>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

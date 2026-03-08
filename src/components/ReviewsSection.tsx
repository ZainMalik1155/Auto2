import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { useState } from "react";

const reviews = [
  {
    name: "Slim B.",
    location: "Inkster, MI",
    rating: 5,
    text: "Called Sam's N Son at 2 AM when my car broke down on the freeway. They arrived in under 30 minutes and were incredibly professional. Highly recommend!",
  },
  {
    name: "Katie L.",
    location: "Richmond Hill, Canada",
    rating: 5,
    text: "My car broke down while visiting Michigan. Sam's team was a lifesaver! Quick response, fair price, and they made sure I was safe. Thank you!",
  },
  {
    name: "Rusty M.",
    location: "Grand Rapids, MI",
    rating: 5,
    text: "Best towing service in the area. They handled my vehicle with care and got me to the shop quickly. Will definitely use again.",
  },
  {
    name: "Avani N.",
    location: "Dearborn, MI",
    rating: 5,
    text: "Locked my keys in my car and Sam's N Son came out right away. The technician was friendly and had me back in my car in minutes. Five stars!",
  },
];

export default function ReviewsSection() {
  const [active, setActive] = useState(0);

  return (
    <section id="reviews" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">Testimonials</span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mt-2">
            What Our Customers Say
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card rounded-2xl shadow-card p-8 md:p-12 text-center"
          >
            <Quote className="w-10 h-10 text-accent/30 mx-auto mb-6" />
            <p className="text-foreground text-lg md:text-xl leading-relaxed mb-6">
              "{reviews[active].text}"
            </p>
            <div className="flex items-center justify-center gap-1 mb-3">
              {Array.from({ length: reviews[active].rating }).map((_, i) => (
                <Star key={i} className="w-5 h-5 text-accent fill-accent" />
              ))}
            </div>
            <p className="font-heading font-bold text-foreground">{reviews[active].name}</p>
            <p className="text-muted-foreground text-sm">{reviews[active].location}</p>
          </motion.div>

          <div className="flex items-center justify-center gap-3 mt-8">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`w-3 h-3 rounded-full transition-all ${
                  i === active ? "bg-accent w-8" : "bg-border hover:bg-muted-foreground"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

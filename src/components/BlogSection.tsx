import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const posts = [
  {
    title: "What To Do When Your Car Breaks Down",
    excerpt: "Stay calm and follow these essential steps to stay safe and get help quickly when your vehicle breaks down on the road.",
    date: "Mar 5, 2026",
  },
  {
    title: "Top Reasons You May Need a Tow Truck",
    excerpt: "From accidents to dead batteries, discover the most common situations that require professional towing services.",
    date: "Feb 20, 2026",
  },
  {
    title: "How Roadside Assistance Can Save Your Day",
    excerpt: "Learn how having access to reliable roadside assistance can turn a stressful situation into a minor inconvenience.",
    date: "Feb 10, 2026",
  },
];

export default function BlogSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">Blog</span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mt-2">
            Latest Articles
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-card rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all hover:-translate-y-1 cursor-pointer"
            >
              <span className="text-muted-foreground text-sm">{p.date}</span>
              <h3 className="font-heading font-bold text-lg text-foreground mt-2 mb-3 group-hover:text-primary transition-colors">
                {p.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">{p.excerpt}</p>
              <span className="inline-flex items-center gap-1 text-accent font-semibold text-sm group-hover:gap-2 transition-all">
                Read More <ArrowRight className="w-4 h-4" />
              </span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

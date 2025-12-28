import { motion } from "framer-motion";
import { Leaf, Brain, Award, Heart } from "lucide-react";

const features = [
  {
    icon: Leaf,
    title: "Rooted in Indian Wisdom",
    description:
      "Our practices draw from 5,000 years of yogic and Ayurvedic traditions, offering authentic transformative experiences.",
  },
  {
    icon: Brain,
    title: "Backed by Modern Science",
    description:
      "Every program is designed with evidence-based approaches, ensuring measurable benefits for mind and body.",
  },
  {
    icon: Award,
    title: "Certified Facilitators",
    description:
      "Learn from experienced practitioners with internationally recognized certifications and years of practice.",
  },
  {
    icon: Heart,
    title: "Holistic Approach",
    description:
      "We address physical, mental, emotional, and spiritual dimensions for complete wellbeing transformation.",
  },
];

export const WhySection = () => {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block text-primary font-medium tracking-widest uppercase text-sm mb-4">
                Why Shanthipath
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">
                Ancient Wisdom,<br />Modern Wellness
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-10">
                Shanthipath bridges the gap between timeless wisdom and 
                contemporary science, creating programs that honor tradition 
                while delivering measurable results.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-sage-light flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-sage-dark" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg text-foreground mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-sage" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-32 h-32 mx-auto rounded-full bg-primary/20 flex items-center justify-center mb-8 animate-float">
                    <div className="w-24 h-24 rounded-full bg-primary/40 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center">
                        <Leaf className="w-8 h-8 text-primary-foreground" />
                      </div>
                    </div>
                  </div>
                  <p className="font-serif text-2xl text-sage-dark mb-2">
                    5,000+ Years
                  </p>
                  <p className="text-muted-foreground">
                    of Yogic Wisdom
                  </p>
                </div>
              </div>
            </div>
            {/* Decorative circles */}
            <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-sage-light/50 -z-10" />
            <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-cream-dark -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

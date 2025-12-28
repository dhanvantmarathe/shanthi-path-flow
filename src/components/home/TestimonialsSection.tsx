import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "HR Director, TechCorp India",
    content:
      "The corporate wellness program transformed our workplace culture. Employee stress levels dropped significantly, and productivity soared. Shanthipath's approach is truly holistic.",
    rating: 5,
  },
  {
    name: "Rajesh Menon",
    role: "Retreat Participant",
    content:
      "The 7-day healing retreat in Rishikesh was life-changing. The facilitators created a safe space for deep inner work. I returned home with new perspectives and practices that I still follow.",
    rating: 5,
  },
  {
    name: "Ananya Krishnan",
    role: "Online Member",
    content:
      "As a busy professional, the online platform is perfect for me. The live classes feel personal, and the recorded library means I never miss a practice. Worth every rupee.",
    rating: 5,
  },
];

const stats = [
  { value: "10,000+", label: "Lives Transformed" },
  { value: "50+", label: "Retreats Conducted" },
  { value: "100+", label: "Corporate Clients" },
  { value: "4.9", label: "Average Rating" },
];

export const TestimonialsSection = () => {
  return (
    <section className="section-padding">
      <div className="container-custom">
        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <p className="font-serif text-4xl md:text-5xl text-primary mb-2">
                {stat.value}
              </p>
              <p className="text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Testimonials Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-primary font-medium tracking-widest uppercase text-sm mb-4">
            Testimonials
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground">
            Stories of Transformation
          </h2>
        </motion.div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card variant="sage" className="h-full">
                <CardContent className="pt-8">
                  <Quote className="w-10 h-10 text-primary/40 mb-4" />
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className="fill-primary text-primary"
                      />
                    ))}
                  </div>
                  <p className="text-foreground leading-relaxed mb-6">
                    "{testimonial.content}"
                  </p>
                  <div>
                    <p className="font-serif text-lg text-foreground">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

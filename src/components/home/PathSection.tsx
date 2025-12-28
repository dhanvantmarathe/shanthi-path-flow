import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Mountain, Building2, Monitor } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import retreatImage from "@/assets/retreat-location.jpg";
import corporateImage from "@/assets/corporate-wellness.jpg";
import onlineImage from "@/assets/online-wellness.jpg";

const paths = [
  {
    title: "Retreats",
    description:
      "Immerse yourself in transformative experiences at serene locations. Disconnect to reconnect with your true self.",
    icon: Mountain,
    image: retreatImage,
    link: "/retreats",
    cta: "Explore Retreats",
  },
  {
    title: "Corporate Wellness",
    description:
      "Elevate workplace wellbeing with customized programs designed to boost productivity and reduce burnout.",
    icon: Building2,
    image: corporateImage,
    link: "/corporate",
    cta: "For Organizations",
  },
  {
    title: "Online Studio",
    description:
      "Access live classes, recorded sessions, and courses from anywhere. Your wellness journey, on your schedule.",
    icon: Monitor,
    image: onlineImage,
    link: "/online",
    cta: "Join Online",
  },
];

export const PathSection = () => {
  return (
    <section className="section-padding bg-secondary">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-primary font-medium tracking-widest uppercase text-sm mb-4">
            Your Journey Begins Here
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">
            Choose Your Path
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Whether you seek deep immersion, workplace transformation, or 
            flexible online learning—we have the perfect path for you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {paths.map((path, index) => (
            <motion.div
              key={path.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link to={path.link} className="block group">
                <Card variant="feature" className="h-full overflow-hidden">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={path.image}
                      alt={path.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <div className="w-12 h-12 rounded-full bg-primary/90 flex items-center justify-center">
                        <path.icon className="w-6 h-6 text-primary-foreground" />
                      </div>
                    </div>
                  </div>
                  <CardContent className="pt-6">
                    <h3 className="font-serif text-2xl text-foreground mb-3 group-hover:text-primary transition-colors">
                      {path.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      {path.description}
                    </p>
                    <span className="inline-flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 transition-all">
                      {path.cta}
                      <ArrowRight size={16} />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

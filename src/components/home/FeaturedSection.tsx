import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Calendar, MapPin, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const featuredPrograms = [
  {
    type: "Retreat",
    title: "Weekend Healing Retreat",
    location: "Coorg, Karnataka",
    date: "Jan 24-26, 2025",
    duration: "3 Days",
    description: "A transformative weekend of yoga, meditation, and sound healing in the misty hills.",
    price: "₹18,500",
    link: "/retreats/weekend-healing",
    badge: "Filling Fast",
  },
  {
    type: "Corporate",
    title: "Mindful Leadership Program",
    location: "Your Office / Virtual",
    date: "Flexible Dates",
    duration: "8 Weeks",
    description: "Equip your leaders with mindfulness tools to enhance decision-making and team cohesion.",
    price: "Custom",
    link: "/corporate",
    badge: "Popular",
  },
  {
    type: "Online",
    title: "Yoga Foundations Course",
    location: "Online",
    date: "Start Anytime",
    duration: "6 Weeks",
    description: "Master the fundamentals of yoga with our comprehensive online course for beginners.",
    price: "₹4,999",
    link: "/online",
    badge: "Bestseller",
  },
];

export const FeaturedSection = () => {
  return (
    <section className="section-padding bg-cream-dark">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6"
        >
          <div>
            <span className="inline-block text-primary font-medium tracking-widest uppercase text-sm mb-4">
              Featured Programs
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground">
              Start Your Journey
            </h2>
          </div>
          <Link to="/retreats">
            <Button variant="outline" size="lg">
              View All Programs
              <ArrowRight size={16} />
            </Button>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredPrograms.map((program, index) => (
            <motion.div
              key={program.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link to={program.link} className="block group h-full">
                <Card variant="elevated" className="h-full">
                  <CardHeader className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-primary uppercase tracking-wider">
                        {program.type}
                      </span>
                      <Badge variant="secondary" className="bg-sage-light text-sage-dark">
                        {program.badge}
                      </Badge>
                    </div>
                    <h3 className="font-serif text-2xl text-foreground group-hover:text-primary transition-colors">
                      {program.title}
                    </h3>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      {program.description}
                    </p>
                    <div className="space-y-2 pt-2">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin size={14} className="text-primary" />
                        {program.location}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar size={14} className="text-primary" />
                        {program.date}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock size={14} className="text-primary" />
                        {program.duration}
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <span className="font-serif text-xl text-foreground">
                        {program.price}
                      </span>
                      <span className="inline-flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 transition-all">
                        Learn More
                        <ArrowRight size={16} />
                      </span>
                    </div>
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

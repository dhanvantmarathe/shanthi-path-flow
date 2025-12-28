import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Mountain,
  Heart,
  Sun,
  Users,
  MapPin,
  Calendar,
  ArrowRight,
  Leaf,
  Sparkles,
  Waves,
} from "lucide-react";
import heroImage from "@/assets/hero-retreat.jpg";
import locationImage from "@/assets/retreat-location.jpg";

const retreatTypes = [
  {
    icon: Sun,
    title: "Weekend Retreats",
    duration: "2-3 Days",
    description:
      "Perfect for beginners. A quick reset to recharge your mind and body in serene natural settings.",
    price: "From ₹12,000",
    link: "/retreats/weekend",
  },
  {
    icon: Heart,
    title: "Deep Healing Retreats",
    duration: "5-7 Days",
    description:
      "Intensive programs for profound transformation. Includes yoga, meditation, sound healing, and ice baths.",
    price: "From ₹35,000",
    link: "/retreats/deep-healing",
  },
  {
    icon: Users,
    title: "Corporate Retreats",
    duration: "2-5 Days",
    description:
      "Build team cohesion and leadership skills through mindfulness practices in inspiring locations.",
    price: "Custom Pricing",
    link: "/corporate#retreats",
  },
  {
    icon: Sparkles,
    title: "City Wellness Sessions",
    duration: "1 Day",
    description:
      "Experience Shanthipath in your city. One-day intensive workshops for urban seekers.",
    price: "From ₹2,500",
    link: "/retreats/city-sessions",
  },
];

const practices = [
  { icon: Leaf, name: "Yoga" },
  { icon: Waves, name: "Pranayama" },
  { icon: Heart, name: "Meditation" },
  { icon: Sparkles, name: "Sound Healing" },
  { icon: Mountain, name: "Ice Bath" },
];

const upcomingRetreats = [
  {
    title: "Weekend Healing Retreat",
    location: "Coorg, Karnataka",
    date: "Jan 24-26, 2025",
    price: "₹18,500",
    spots: 4,
    badge: "Filling Fast",
  },
  {
    title: "7-Day Transformation Journey",
    location: "Rishikesh, Uttarakhand",
    date: "Feb 8-14, 2025",
    price: "₹45,000",
    spots: 8,
    badge: "Popular",
  },
  {
    title: "Silent Meditation Retreat",
    location: "Dharamshala, HP",
    date: "Mar 1-5, 2025",
    price: "₹28,000",
    spots: 12,
    badge: "New",
  },
];

const Retreats = () => {
  return (
    <>
      <Helmet>
        <title>Wellness Retreats | Shanthipath – Transform Your Life</title>
        <meta
          name="description"
          content="Join transformative wellness retreats with Shanthipath. Weekend getaways, deep healing programs, and corporate retreats at scenic locations across India."
        />
      </Helmet>
      <Layout>
        {/* Hero */}
        <section className="relative min-h-[70vh] flex items-center">
          <div className="absolute inset-0">
            <img
              src={heroImage}
              alt="Serene wellness retreat setting"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-transparent" />
          </div>
          <div className="container-custom relative z-10">
            <div className="max-w-2xl">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-block text-primary font-medium tracking-widest uppercase text-sm mb-4"
              >
                Shanthipath Retreats
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="font-serif text-5xl md:text-6xl text-foreground leading-tight mb-6"
              >
                Disconnect to <span className="text-primary">Reconnect</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-xl text-muted-foreground mb-8"
              >
                Immerse yourself in transformative experiences at serene
                locations. Leave behind the noise and rediscover your inner
                peace.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex gap-4"
              >
                <Button variant="hero" size="xl">
                  View Upcoming Retreats
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Philosophy */}
        <section className="section-padding bg-secondary">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <span className="text-primary font-medium tracking-widest uppercase text-sm mb-4 block">
                  Our Philosophy
                </span>
                <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">
                  What is a Shanthipath Retreat?
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  A Shanthipath retreat is more than a getaway—it's a journey
                  inward. We combine ancient yogic practices with modern
                  wellness science to create transformative experiences that
                  address body, mind, and spirit.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Each retreat is carefully designed by certified facilitators
                  who guide you through practices like yoga, pranayama,
                  meditation, sound healing, and more. We believe in creating
                  safe spaces where deep healing can occur naturally.
                </p>
                <div className="flex flex-wrap gap-3">
                  {practices.map((practice) => (
                    <div
                      key={practice.name}
                      className="flex items-center gap-2 px-4 py-2 bg-sage-light rounded-full"
                    >
                      <practice.icon size={16} className="text-sage-dark" />
                      <span className="text-sm font-medium text-sage-dark">
                        {practice.name}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <img
                  src={locationImage}
                  alt="Retreat location"
                  className="rounded-3xl shadow-elevated"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Retreat Types */}
        <section className="section-padding">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="text-primary font-medium tracking-widest uppercase text-sm mb-4 block">
                Find Your Fit
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">
                Types of Retreats
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                From weekend escapes to deep healing journeys, choose the
                experience that matches your needs and schedule.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {retreatTypes.map((type, index) => (
                <motion.div
                  key={type.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link to={type.link} className="block group">
                    <Card variant="feature" className="h-full">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="w-14 h-14 rounded-2xl bg-sage-light flex items-center justify-center">
                            <type.icon className="w-7 h-7 text-sage-dark" />
                          </div>
                          <Badge variant="outline">{type.duration}</Badge>
                        </div>
                        <CardTitle className="text-2xl group-hover:text-primary transition-colors">
                          {type.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <p className="text-muted-foreground leading-relaxed">
                          {type.description}
                        </p>
                        <div className="flex items-center justify-between pt-4 border-t border-border">
                          <span className="font-serif text-xl text-foreground">
                            {type.price}
                          </span>
                          <span className="inline-flex items-center gap-2 text-primary font-medium group-hover:gap-3 transition-all">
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

        {/* Upcoming Retreats */}
        <section className="section-padding bg-cream-dark">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="text-primary font-medium tracking-widest uppercase text-sm mb-4 block">
                Book Your Spot
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-foreground">
                Upcoming Retreats
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {upcomingRetreats.map((retreat, index) => (
                <motion.div
                  key={retreat.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card variant="elevated" className="h-full">
                    <CardHeader>
                      <Badge className="w-fit bg-sage-light text-sage-dark">
                        {retreat.badge}
                      </Badge>
                      <CardTitle className="text-xl">
                        {retreat.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <MapPin size={14} className="text-primary" />
                          {retreat.location}
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Calendar size={14} className="text-primary" />
                          {retreat.date}
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-4 border-t border-border">
                        <div>
                          <p className="font-serif text-xl text-foreground">
                            {retreat.price}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {retreat.spots} spots left
                          </p>
                        </div>
                        <Button size="sm">Book Now</Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mt-12"
            >
              <Link to="/contact">
                <Button variant="outline" size="lg">
                  Enquire About Retreats
                  <ArrowRight size={16} />
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default Retreats;

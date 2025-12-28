import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Building2,
  Users,
  Brain,
  Heart,
  Target,
  LineChart,
  Laptop,
  MapPin,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import corporateImage from "@/assets/corporate-wellness.jpg";

const offerings = [
  {
    icon: Building2,
    title: "Onsite Wellness Programs",
    description:
      "Bring wellness to your workplace with regular yoga, meditation, and stress management sessions conducted at your office.",
  },
  {
    icon: Laptop,
    title: "Online Wellness Sessions",
    description:
      "Virtual wellness programs for distributed teams. Live sessions accessible from anywhere, anytime.",
  },
  {
    icon: Users,
    title: "Hybrid Programs",
    description:
      "Combine the best of both worlds with our flexible hybrid approach tailored to your team's needs.",
  },
  {
    icon: MapPin,
    title: "Corporate Retreats",
    description:
      "Team-building retreats that combine wellness practices with leadership development in inspiring locations.",
  },
  {
    icon: Target,
    title: "Wellness Events & Workshops",
    description:
      "One-time wellness events for conferences, team offsites, or special occasions.",
  },
];

const process = [
  {
    step: "01",
    title: "Assessment",
    description:
      "We begin with a comprehensive assessment of your organization's wellness needs, culture, and goals.",
  },
  {
    step: "02",
    title: "Custom Program Design",
    description:
      "Our experts design a tailored program that addresses your specific challenges and objectives.",
  },
  {
    step: "03",
    title: "Program Delivery",
    description:
      "Certified facilitators deliver engaging sessions that resonate with your team.",
  },
  {
    step: "04",
    title: "Feedback & Reporting",
    description:
      "Regular feedback loops and detailed reports to measure impact and optimize the program.",
  },
];

const packages = [
  {
    name: "Starter",
    duration: "4 Weeks",
    description: "Perfect for teams new to corporate wellness",
    features: [
      "Weekly yoga sessions",
      "2 meditation workshops",
      "Stress management toolkit",
      "Basic wellness assessment",
    ],
    price: "₹75,000",
    popular: false,
  },
  {
    name: "Growth",
    duration: "8-12 Weeks",
    description: "Comprehensive program for lasting impact",
    features: [
      "Bi-weekly yoga sessions",
      "Monthly meditation workshops",
      "Breathwork training",
      "Leadership mindfulness",
      "Wellness metrics tracking",
      "Dedicated wellness coordinator",
    ],
    price: "₹1,50,000",
    popular: true,
  },
  {
    name: "Annual Partner",
    duration: "12 Months",
    description: "Full-scale wellness transformation",
    features: [
      "Unlimited sessions",
      "Quarterly retreats",
      "Executive coaching",
      "Mental health support",
      "Custom content library",
      "ROI reporting",
      "Priority support",
    ],
    price: "Custom",
    popular: false,
  },
];

const Corporate = () => {
  return (
    <>
      <Helmet>
        <title>Corporate Wellness Programs | Shanthipath – Transform Your Workplace</title>
        <meta
          name="description"
          content="Elevate workplace wellbeing with Shanthipath's corporate wellness programs. Reduce burnout, boost productivity, and support employee mental health."
        />
      </Helmet>
      <Layout>
        {/* Hero */}
        <section className="relative min-h-[70vh] flex items-center">
          <div className="absolute inset-0">
            <img
              src={corporateImage}
              alt="Corporate wellness session"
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
                Corporate Wellness
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="font-serif text-5xl md:text-6xl text-foreground leading-tight mb-6"
              >
                Wellness That <span className="text-primary">Works</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-xl text-muted-foreground mb-8"
              >
                Elevate your workplace with programs designed to reduce burnout,
                boost productivity, and create a thriving organizational culture.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Link to="/contact">
                  <Button variant="hero" size="xl">
                    Book a Consultation
                    <ArrowRight size={20} />
                  </Button>
                </Link>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="section-padding bg-secondary">
          <div className="container-custom">
            <div className="grid lg:grid-cols-3 gap-8 text-center">
              {[
                {
                  icon: Brain,
                  title: "Reduce Burnout",
                  stat: "40%",
                  description: "reduction in reported stress levels",
                },
                {
                  icon: LineChart,
                  title: "Boost Productivity",
                  stat: "25%",
                  description: "improvement in focus and efficiency",
                },
                {
                  icon: Heart,
                  title: "Improve Wellbeing",
                  stat: "85%",
                  description: "employees report better work-life balance",
                },
              ].map((benefit, index) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="w-16 h-16 rounded-2xl bg-sage-light flex items-center justify-center mx-auto mb-6">
                    <benefit.icon className="w-8 h-8 text-sage-dark" />
                  </div>
                  <p className="font-serif text-5xl text-primary mb-2">
                    {benefit.stat}
                  </p>
                  <h3 className="font-serif text-xl text-foreground mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Offerings */}
        <section className="section-padding">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="text-primary font-medium tracking-widest uppercase text-sm mb-4 block">
                What We Offer
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">
                Corporate Wellness Solutions
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Flexible programs designed to fit your organization's unique
                needs, culture, and budget.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {offerings.map((offering, index) => (
                <motion.div
                  key={offering.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card variant="feature" className="h-full">
                    <CardHeader>
                      <div className="w-12 h-12 rounded-xl bg-sage-light flex items-center justify-center mb-4">
                        <offering.icon className="w-6 h-6 text-sage-dark" />
                      </div>
                      <CardTitle className="text-xl">
                        {offering.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground leading-relaxed">
                        {offering.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="section-padding bg-cream-dark">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="text-primary font-medium tracking-widest uppercase text-sm mb-4 block">
                How We Work
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-foreground">
                Our Process
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-4 gap-8">
              {process.map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="font-serif text-6xl text-sage-light mb-4">
                    {step.step}
                  </div>
                  <h3 className="font-serif text-xl text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Packages */}
        <section className="section-padding">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="text-primary font-medium tracking-widest uppercase text-sm mb-4 block">
                Investment
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">
                Corporate Packages
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Choose a package or let us create a custom solution for your
                organization.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {packages.map((pkg, index) => (
                <motion.div
                  key={pkg.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card
                    variant={pkg.popular ? "elevated" : "default"}
                    className={`h-full ${
                      pkg.popular ? "border-primary ring-1 ring-primary" : ""
                    }`}
                  >
                    <CardHeader>
                      {pkg.popular && (
                        <Badge className="w-fit bg-primary text-primary-foreground mb-2">
                          Most Popular
                        </Badge>
                      )}
                      <CardTitle className="text-2xl">{pkg.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">
                        {pkg.duration}
                      </p>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <p className="text-muted-foreground">
                        {pkg.description}
                      </p>
                      <ul className="space-y-3">
                        {pkg.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2 text-sm"
                          >
                            <CheckCircle
                              size={16}
                              className="text-primary mt-0.5 flex-shrink-0"
                            />
                            {feature}
                          </li>
                        ))}
                      </ul>
                      <div className="pt-4 border-t border-border">
                        <p className="font-serif text-3xl text-foreground mb-4">
                          {pkg.price}
                        </p>
                        <Link to="/contact">
                          <Button
                            variant={pkg.popular ? "default" : "outline"}
                            className="w-full"
                          >
                            Get Started
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding bg-charcoal">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-2xl mx-auto"
            >
              <h2 className="font-serif text-4xl md:text-5xl text-cream mb-6">
                Ready to Transform Your Workplace?
              </h2>
              <p className="text-cream/70 text-lg mb-8">
                Let's discuss how Shanthipath can support your organization's
                wellness journey.
              </p>
              <Link to="/contact">
                <Button variant="hero" size="xl">
                  Book a Consultation
                  <ArrowRight size={20} />
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default Corporate;

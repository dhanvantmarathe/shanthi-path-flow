import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Play,
  Video,
  BookOpen,
  Calendar,
  Clock,
  Users,
  CheckCircle,
  ArrowRight,
  Wifi,
} from "lucide-react";
import onlineImage from "@/assets/online-wellness.jpg";

const features = [
  {
    icon: Video,
    title: "Live Online Studio",
    description:
      "Join live yoga and meditation classes from anywhere. Real-time guidance from certified instructors.",
    cta: "View Schedule",
  },
  {
    icon: Play,
    title: "On-Demand Library",
    description:
      "Access 500+ recorded sessions. Practice yoga, breathwork, and meditation on your schedule.",
    cta: "Browse Library",
  },
  {
    icon: BookOpen,
    title: "Structured Courses",
    description:
      "Deep-dive into specific topics with our comprehensive online courses and modules.",
    cta: "Explore Courses",
  },
];

const schedule = [
  { time: "6:00 AM", class: "Morning Yoga Flow", instructor: "Priya K.", days: "Mon, Wed, Fri" },
  { time: "7:30 AM", class: "Pranayama & Meditation", instructor: "Rajesh M.", days: "Daily" },
  { time: "12:00 PM", class: "Lunch Break Stretch", instructor: "Ananya S.", days: "Mon-Fri" },
  { time: "6:00 PM", class: "Evening Hatha Yoga", instructor: "Vikram R.", days: "Tue, Thu" },
  { time: "8:00 PM", class: "Sleep & Relaxation", instructor: "Meera D.", days: "Daily" },
];

const courses = [
  {
    title: "Yoga Foundations",
    duration: "6 Weeks",
    level: "Beginner",
    description: "Master the fundamentals of yoga with our comprehensive beginner course.",
    modules: 24,
    price: "₹4,999",
  },
  {
    title: "Breathwork & Nervous System",
    duration: "4 Weeks",
    level: "All Levels",
    description: "Learn pranayama techniques to regulate your nervous system and reduce stress.",
    modules: 16,
    price: "₹3,499",
  },
  {
    title: "Meditation Mastery",
    duration: "8 Weeks",
    level: "Intermediate",
    description: "Deepen your meditation practice with advanced techniques and philosophies.",
    modules: 32,
    price: "₹5,999",
  },
];

const plans = [
  {
    name: "Monthly",
    price: "₹999",
    period: "/month",
    features: [
      "Unlimited live classes",
      "Full library access",
      "Community forum",
      "Cancel anytime",
    ],
    popular: false,
  },
  {
    name: "Annual",
    price: "₹7,999",
    period: "/year",
    features: [
      "Everything in Monthly",
      "Save 33%",
      "2 course credits",
      "Priority support",
      "Offline downloads",
    ],
    popular: true,
  },
  {
    name: "Lifetime",
    price: "₹19,999",
    period: "one-time",
    features: [
      "Lifetime access",
      "All current courses",
      "Future course access",
      "1-on-1 session/year",
      "VIP community",
    ],
    popular: false,
  },
];

const Online = () => {
  return (
    <>
      <Helmet>
        <title>Online Wellness Platform | Shanthipath – Yoga & Meditation Classes</title>
        <meta
          name="description"
          content="Access live yoga classes, meditation sessions, and wellness courses online. Join Shanthipath's digital platform for flexible, on-demand wellness."
        />
      </Helmet>
      <Layout>
        {/* Hero */}
        <section className="relative min-h-[70vh] flex items-center">
          <div className="absolute inset-0">
            <img
              src={onlineImage}
              alt="Online yoga practice"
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
                Online Platform
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="font-serif text-5xl md:text-6xl text-foreground leading-tight mb-6"
              >
                Wellness on <span className="text-primary">Your Terms</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-xl text-muted-foreground mb-8"
              >
                Access live classes, recorded sessions, and structured courses
                from anywhere. Your wellness journey, your schedule.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex gap-4"
              >
                <Button variant="hero" size="xl">
                  Start Free Trial
                </Button>
                <Button variant="hero-outline" size="xl">
                  View Pricing
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="section-padding bg-secondary">
          <div className="container-custom">
            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card variant="feature" className="h-full text-center">
                    <CardHeader>
                      <div className="w-16 h-16 rounded-2xl bg-sage-light flex items-center justify-center mx-auto mb-4">
                        <feature.icon className="w-8 h-8 text-sage-dark" />
                      </div>
                      <CardTitle className="text-2xl">{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-muted-foreground leading-relaxed">
                        {feature.description}
                      </p>
                      <Button variant="link" className="text-primary">
                        {feature.cta}
                        <ArrowRight size={16} />
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Live Schedule */}
        <section className="section-padding">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="text-primary font-medium tracking-widest uppercase text-sm mb-4 block">
                Live Studio
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">
                Today's Schedule
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Join live sessions with our expert instructors. All classes are
                recorded for later viewing.
              </p>
            </motion.div>

            <div className="max-w-3xl mx-auto">
              <Card variant="elevated">
                <CardContent className="p-0">
                  {schedule.map((item, index) => (
                    <motion.div
                      key={item.time}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className={`flex items-center justify-between p-6 ${
                        index !== schedule.length - 1
                          ? "border-b border-border"
                          : ""
                      }`}
                    >
                      <div className="flex items-center gap-6">
                        <div className="text-center">
                          <p className="font-serif text-lg text-foreground">
                            {item.time}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {item.days}
                          </p>
                        </div>
                        <div>
                          <p className="font-medium text-foreground">
                            {item.class}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            with {item.instructor}
                          </p>
                        </div>
                      </div>
                      <Button size="sm" variant="sage">
                        <Wifi size={14} />
                        Join
                      </Button>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Courses */}
        <section className="section-padding bg-cream-dark">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="text-primary font-medium tracking-widest uppercase text-sm mb-4 block">
                Deep Learning
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">
                Online Courses
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Structured programs for deep transformation. Learn at your own
                pace with lifetime access.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {courses.map((course, index) => (
                <motion.div
                  key={course.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card variant="elevated" className="h-full">
                    <CardHeader>
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="secondary">{course.level}</Badge>
                        <Badge variant="outline">{course.duration}</Badge>
                      </div>
                      <CardTitle className="text-xl">{course.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-muted-foreground leading-relaxed">
                        {course.description}
                      </p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <BookOpen size={14} className="text-primary" />
                          {course.modules} modules
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock size={14} className="text-primary" />
                          Self-paced
                        </span>
                      </div>
                      <div className="flex items-center justify-between pt-4 border-t border-border">
                        <span className="font-serif text-2xl text-foreground">
                          {course.price}
                        </span>
                        <Button size="sm">Enroll Now</Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section className="section-padding">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="text-primary font-medium tracking-widest uppercase text-sm mb-4 block">
                Membership
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">
                Choose Your Plan
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Start with a 7-day free trial. No credit card required.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {plans.map((plan, index) => (
                <motion.div
                  key={plan.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card
                    variant={plan.popular ? "elevated" : "default"}
                    className={`h-full ${
                      plan.popular ? "border-primary ring-1 ring-primary" : ""
                    }`}
                  >
                    <CardHeader>
                      {plan.popular && (
                        <Badge className="w-fit bg-primary text-primary-foreground mb-2">
                          Best Value
                        </Badge>
                      )}
                      <CardTitle className="text-2xl">{plan.name}</CardTitle>
                      <div className="flex items-baseline gap-1">
                        <span className="font-serif text-4xl text-foreground">
                          {plan.price}
                        </span>
                        <span className="text-muted-foreground">
                          {plan.period}
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <ul className="space-y-3">
                        {plan.features.map((feature) => (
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
                      <Button
                        variant={plan.popular ? "default" : "outline"}
                        className="w-full"
                      >
                        Start Free Trial
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default Online;

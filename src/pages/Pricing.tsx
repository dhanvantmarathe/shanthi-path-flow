import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, ArrowRight, HelpCircle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const retreatPricing = [
  {
    name: "Weekend Retreat",
    duration: "2-3 Days",
    price: "₹12,000 - ₹18,500",
    includes: [
      "Accommodation",
      "All meals (sattvic diet)",
      "Yoga & meditation sessions",
      "Sound healing session",
      "Nature walks",
    ],
  },
  {
    name: "Deep Healing Retreat",
    duration: "5-7 Days",
    price: "₹35,000 - ₹55,000",
    includes: [
      "Premium accommodation",
      "All meals & snacks",
      "Daily yoga & pranayama",
      "Multiple meditation sessions",
      "Sound healing & ice bath",
      "1-on-1 consultation",
      "Take-home wellness kit",
    ],
  },
];

const onlinePlans = [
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

const faqs = [
  {
    question: "What is your cancellation policy for retreats?",
    answer:
      "Retreat bookings can be cancelled up to 14 days before the start date for a full refund. Cancellations within 7-14 days receive 50% refund. Within 7 days, the booking is non-refundable but can be transferred to another person or rescheduled (subject to availability).",
  },
  {
    question: "Can I pay in installments?",
    answer:
      "Yes! For retreats above ₹25,000, we offer EMI options through select payment partners. For corporate programs, we offer flexible payment schedules based on program duration.",
  },
  {
    question: "What's included in corporate program pricing?",
    answer:
      "Corporate pricing includes facilitator fees, program materials, assessments, and reporting. Travel expenses for onsite programs are billed separately. Virtual programs have no additional costs.",
  },
  {
    question: "Do online memberships auto-renew?",
    answer:
      "Monthly and annual memberships auto-renew unless cancelled. You can cancel anytime from your account settings. Lifetime memberships are one-time purchases with no renewal.",
  },
  {
    question: "Are there group discounts?",
    answer:
      "Yes! Groups of 5+ receive 10% off retreats. Groups of 10+ receive 15% off. Contact us for custom group pricing on corporate programs.",
  },
];

const Pricing = () => {
  return (
    <>
      <Helmet>
        <title>Pricing | Shanthipath – Retreats, Corporate & Online Plans</title>
        <meta
          name="description"
          content="View transparent pricing for Shanthipath wellness retreats, corporate programs, and online memberships. Find the right plan for your wellness journey."
        />
      </Helmet>
      <Layout>
        {/* Hero */}
        <section className="section-padding bg-secondary">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-3xl mx-auto"
            >
              <span className="inline-block text-primary font-medium tracking-widest uppercase text-sm mb-4">
                Pricing
              </span>
              <h1 className="font-serif text-5xl md:text-6xl text-foreground mb-6">
                Invest in Your <span className="text-primary">Wellbeing</span>
              </h1>
              <p className="text-xl text-muted-foreground">
                Transparent pricing for all our programs. Choose the path that
                fits your needs and budget.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Retreat Pricing */}
        <section className="section-padding">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="text-primary font-medium tracking-widest uppercase text-sm mb-4 block">
                Retreats
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">
                Retreat Pricing
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                All-inclusive pricing. Prices vary by location and dates.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {retreatPricing.map((retreat, index) => (
                <motion.div
                  key={retreat.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card variant="elevated" className="h-full">
                    <CardHeader>
                      <Badge variant="outline" className="w-fit mb-2">
                        {retreat.duration}
                      </Badge>
                      <CardTitle className="text-2xl">{retreat.name}</CardTitle>
                      <p className="font-serif text-3xl text-primary">
                        {retreat.price}
                      </p>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-4">
                        What's included:
                      </p>
                      <ul className="space-y-2">
                        {retreat.includes.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-sm"
                          >
                            <CheckCircle
                              size={16}
                              className="text-primary mt-0.5 flex-shrink-0"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mt-8"
            >
              <Link to="/retreats">
                <Button size="lg">
                  View Upcoming Retreats
                  <ArrowRight size={16} />
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Corporate Pricing */}
        <section className="section-padding bg-cream-dark">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="text-primary font-medium tracking-widest uppercase text-sm mb-4 block">
                Corporate
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">
                Corporate Wellness
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Custom pricing based on team size, program duration, and
                specific needs. Contact us for a personalized quote.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-2xl mx-auto"
            >
              <Card variant="sage" className="text-center">
                <CardContent className="py-12">
                  <p className="font-serif text-4xl text-foreground mb-4">
                    Starting at ₹75,000
                  </p>
                  <p className="text-muted-foreground mb-6">
                    For a 4-week starter program. Scales based on team size and
                    program complexity.
                  </p>
                  <Link to="/contact">
                    <Button size="lg">
                      Get Custom Quote
                      <ArrowRight size={16} />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </section>

        {/* Online Pricing */}
        <section className="section-padding">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="text-primary font-medium tracking-widest uppercase text-sm mb-4 block">
                Online Platform
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">
                Online Memberships
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Start with a 7-day free trial. No credit card required.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {onlinePlans.map((plan, index) => (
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
                      <Link to="/online">
                        <Button
                          variant={plan.popular ? "default" : "outline"}
                          className="w-full"
                        >
                          Start Free Trial
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="section-padding bg-secondary" id="refund">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <HelpCircle className="w-12 h-12 text-primary mx-auto mb-4" />
              <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">
                Frequently Asked Questions
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-3xl mx-auto"
            >
              <Accordion type="single" collapsible className="space-y-4">
                {faqs.map((faq, index) => (
                  <AccordionItem
                    key={index}
                    value={`item-${index}`}
                    className="bg-card rounded-xl border border-border px-6"
                  >
                    <AccordionTrigger className="text-left font-medium hover:no-underline">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default Pricing;

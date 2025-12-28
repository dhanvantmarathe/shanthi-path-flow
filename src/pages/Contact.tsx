import { Helmet } from "react-helmet-async";
import { useState } from "react";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Send,
  Clock,
} from "lucide-react";
import { toast } from "sonner";

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    value: "hello@shanthipath.com",
    link: "mailto:hello@shanthipath.com",
  },
  {
    icon: Phone,
    title: "Phone",
    value: "+91 98765 43210",
    link: "tel:+919876543210",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: "+91 98765 43210",
    link: "https://wa.me/919876543210",
  },
  {
    icon: Clock,
    title: "Response Time",
    value: "Within 24 hours",
    link: null,
  },
];

const Contact = () => {
  const [formType, setFormType] = useState<"retreat" | "corporate" | "general">(
    "general"
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast.success("Message sent successfully!", {
      description: "We'll get back to you within 24 hours.",
    });

    setIsSubmitting(false);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <>
      <Helmet>
        <title>Contact Us | Shanthipath – Get in Touch</title>
        <meta
          name="description"
          content="Contact Shanthipath for retreat enquiries, corporate wellness consultations, or general questions. We're here to guide your wellness journey."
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
                Contact Us
              </span>
              <h1 className="font-serif text-5xl md:text-6xl text-foreground mb-6">
                Let's Start a <span className="text-primary">Conversation</span>
              </h1>
              <p className="text-xl text-muted-foreground">
                Have questions about our programs? Want to book a retreat or
                discuss corporate wellness? We're here to help.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contact Form & Info */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Form */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="lg:col-span-2"
              >
                <Card variant="elevated">
                  <CardHeader>
                    <CardTitle className="text-2xl">Send Us a Message</CardTitle>
                    <div className="flex gap-2 mt-4">
                      {[
                        { id: "general", label: "General" },
                        { id: "retreat", label: "Retreat Enquiry" },
                        { id: "corporate", label: "Corporate" },
                      ].map((type) => (
                        <Button
                          key={type.id}
                          variant={formType === type.id ? "default" : "outline"}
                          size="sm"
                          onClick={() =>
                            setFormType(
                              type.id as "retreat" | "corporate" | "general"
                            )
                          }
                        >
                          {type.label}
                        </Button>
                      ))}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Full Name *</Label>
                          <Input
                            id="name"
                            name="name"
                            placeholder="Your name"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email *</Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="your@email.com"
                            required
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone</Label>
                          <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            placeholder="+91 98765 43210"
                          />
                        </div>
                        {formType === "corporate" && (
                          <div className="space-y-2">
                            <Label htmlFor="company">Company Name</Label>
                            <Input
                              id="company"
                              name="company"
                              placeholder="Your company"
                            />
                          </div>
                        )}
                        {formType === "retreat" && (
                          <div className="space-y-2">
                            <Label htmlFor="retreat">Interested In</Label>
                            <Select name="retreat">
                              <SelectTrigger>
                                <SelectValue placeholder="Select retreat type" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="weekend">
                                  Weekend Retreat
                                </SelectItem>
                                <SelectItem value="deep-healing">
                                  Deep Healing Retreat
                                </SelectItem>
                                <SelectItem value="corporate">
                                  Corporate Retreat
                                </SelectItem>
                                <SelectItem value="city">
                                  City Wellness Session
                                </SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        )}
                        {formType === "general" && (
                          <div className="space-y-2">
                            <Label htmlFor="subject">Subject</Label>
                            <Select name="subject">
                              <SelectTrigger>
                                <SelectValue placeholder="Select subject" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="general">
                                  General Enquiry
                                </SelectItem>
                                <SelectItem value="online">
                                  Online Platform
                                </SelectItem>
                                <SelectItem value="support">
                                  Support
                                </SelectItem>
                                <SelectItem value="partnership">
                                  Partnership
                                </SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        )}
                      </div>

                      {formType === "corporate" && (
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="teamSize">Team Size</Label>
                            <Select name="teamSize">
                              <SelectTrigger>
                                <SelectValue placeholder="Select team size" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="10-50">10-50</SelectItem>
                                <SelectItem value="51-200">51-200</SelectItem>
                                <SelectItem value="201-500">201-500</SelectItem>
                                <SelectItem value="500+">500+</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="program">Program Interest</Label>
                            <Select name="program">
                              <SelectTrigger>
                                <SelectValue placeholder="Select program" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="onsite">
                                  Onsite Sessions
                                </SelectItem>
                                <SelectItem value="online">
                                  Online Sessions
                                </SelectItem>
                                <SelectItem value="hybrid">
                                  Hybrid Program
                                </SelectItem>
                                <SelectItem value="retreat">
                                  Corporate Retreat
                                </SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                      )}

                      <div className="space-y-2">
                        <Label htmlFor="message">Message *</Label>
                        <Textarea
                          id="message"
                          name="message"
                          placeholder="Tell us about your wellness goals..."
                          rows={5}
                          required
                        />
                      </div>

                      <Button
                        type="submit"
                        size="lg"
                        disabled={isSubmitting}
                        className="w-full md:w-auto"
                      >
                        {isSubmitting ? (
                          "Sending..."
                        ) : (
                          <>
                            Send Message
                            <Send size={16} />
                          </>
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <Card variant="sage">
                  <CardContent className="pt-8">
                    <h3 className="font-serif text-xl text-foreground mb-6">
                      Get in Touch
                    </h3>
                    <div className="space-y-6">
                      {contactInfo.map((info) => (
                        <div key={info.title} className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                            <info.icon className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">
                              {info.title}
                            </p>
                            {info.link ? (
                              <a
                                href={info.link}
                                className="font-medium text-foreground hover:text-primary transition-colors"
                              >
                                {info.value}
                              </a>
                            ) : (
                              <p className="font-medium text-foreground">
                                {info.value}
                              </p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card variant="elevated">
                  <CardContent className="pt-8">
                    <div className="flex items-start gap-4">
                      <MapPin className="w-6 h-6 text-primary flex-shrink-0" />
                      <div>
                        <h3 className="font-serif text-lg text-foreground mb-2">
                          Our Location
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">
                          Shanthipath Wellness Center
                          <br />
                          #42, Peace Avenue
                          <br />
                          Indiranagar, Bangalore
                          <br />
                          Karnataka 560038, India
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default Contact;

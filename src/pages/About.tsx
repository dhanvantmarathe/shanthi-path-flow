import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Leaf, Heart, Target, Award, Users } from "lucide-react";
import retreatImage from "@/assets/retreat-location.jpg";

const values = [
  {
    icon: Leaf,
    title: "Authenticity",
    description:
      "We honor the roots of yogic traditions while making them accessible to modern seekers.",
  },
  {
    icon: Heart,
    title: "Compassion",
    description:
      "Every program is designed with care for the unique journey of each individual.",
  },
  {
    icon: Target,
    title: "Excellence",
    description:
      "We maintain the highest standards in facilitator training and program delivery.",
  },
  {
    icon: Users,
    title: "Community",
    description:
      "We believe in the power of sangha—community—to support individual growth.",
  },
];

const facilitators = [
  {
    name: "Dr. Arun Sharma",
    role: "Founder & Lead Facilitator",
    bio: "With over 20 years of experience in yoga therapy and Ayurveda, Dr. Sharma brings deep wisdom to every program.",
    certifications: ["E-RYT 500", "IAYT Certified", "Ayurveda Practitioner"],
  },
  {
    name: "Priya Krishnamurthy",
    role: "Senior Yoga Facilitator",
    bio: "A former corporate executive turned yoga teacher, Priya specializes in stress management and corporate wellness.",
    certifications: ["RYT 500", "Corporate Wellness Specialist"],
  },
  {
    name: "Rajesh Menon",
    role: "Meditation & Breathwork Expert",
    bio: "Trained in the Himalayas, Rajesh guides seekers through transformative meditation and pranayama practices.",
    certifications: ["Meditation Teacher", "Breathwork Facilitator"],
  },
];

const About = () => {
  return (
    <>
      <Helmet>
        <title>About Us | Shanthipath – Our Story & Mission</title>
        <meta
          name="description"
          content="Learn about Shanthipath's mission to bring holistic wellness rooted in Indian wisdom to modern seekers. Meet our certified facilitators."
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
                About Shanthipath
              </span>
              <h1 className="font-serif text-5xl md:text-6xl text-foreground mb-6">
                Where Tradition Meets <span className="text-primary">Transformation</span>
              </h1>
              <p className="text-xl text-muted-foreground">
                Founded on the belief that ancient wisdom holds the keys to
                modern wellness, Shanthipath bridges the timeless and the
                contemporary.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <img
                  src={retreatImage}
                  alt="Shanthipath retreat center"
                  className="rounded-3xl shadow-elevated"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <span className="text-primary font-medium tracking-widest uppercase text-sm mb-4 block">
                  Our Story
                </span>
                <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">
                  Vision & Mission
                </h2>
                <div className="space-y-6 text-muted-foreground leading-relaxed">
                  <p>
                    <strong className="text-foreground">Vision:</strong> To make
                    the transformative power of Indian wellness traditions
                    accessible to every seeker, creating a world where holistic
                    health is the norm, not the exception.
                  </p>
                  <p>
                    <strong className="text-foreground">Mission:</strong> To
                    deliver authentic, science-backed wellness experiences that
                    honor ancient wisdom while meeting modern needs—through
                    retreats, corporate programs, and digital platforms.
                  </p>
                  <p>
                    Founded in 2018, Shanthipath emerged from a simple
                    observation: despite the wellness boom, most offerings
                    either diluted tradition for commercial appeal or remained
                    inaccessible to everyday seekers. We set out to change that.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Philosophy */}
        <section className="section-padding bg-cream-dark">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="text-primary font-medium tracking-widest uppercase text-sm mb-4 block">
                Our Philosophy
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">
                Indian Roots, Modern Science
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                We believe the best wellness approach combines the depth of
                5,000-year-old practices with the rigor of contemporary
                research.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card variant="sage" className="h-full text-center">
                    <CardContent className="pt-8">
                      <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center mx-auto mb-4">
                        <value.icon className="w-7 h-7 text-primary" />
                      </div>
                      <h3 className="font-serif text-xl text-foreground mb-2">
                        {value.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {value.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Facilitators */}
        <section className="section-padding" id="facilitators">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="text-primary font-medium tracking-widest uppercase text-sm mb-4 block">
                Our Team
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">
                Meet Our Facilitators
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Learn from experienced practitioners with internationally
                recognized certifications.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {facilitators.map((facilitator, index) => (
                <motion.div
                  key={facilitator.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card variant="elevated" className="h-full">
                    <CardContent className="pt-8 text-center">
                      <div className="w-24 h-24 rounded-full bg-sage-light flex items-center justify-center mx-auto mb-6">
                        <span className="font-serif text-3xl text-sage-dark">
                          {facilitator.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </span>
                      </div>
                      <h3 className="font-serif text-xl text-foreground mb-1">
                        {facilitator.name}
                      </h3>
                      <p className="text-sm text-primary mb-4">
                        {facilitator.role}
                      </p>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                        {facilitator.bio}
                      </p>
                      <div className="flex flex-wrap gap-2 justify-center">
                        {facilitator.certifications.map((cert) => (
                          <span
                            key={cert}
                            className="text-xs px-3 py-1 bg-secondary rounded-full text-muted-foreground"
                          >
                            {cert}
                          </span>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section className="section-padding bg-secondary">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <Award className="w-16 h-16 text-primary mx-auto mb-6" />
              <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
                Certified Excellence
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
                Our programs and facilitators are certified by leading
                international bodies including Yoga Alliance, IAYT, and various
                Ayurveda institutions.
              </p>
              <div className="flex flex-wrap justify-center gap-8">
                {["Yoga Alliance", "IAYT", "Ayurveda Board", "ICF"].map(
                  (cert) => (
                    <div
                      key={cert}
                      className="px-6 py-3 bg-card rounded-lg shadow-soft"
                    >
                      <span className="font-medium text-foreground">{cert}</span>
                    </div>
                  )
                )}
              </div>
            </motion.div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default About;

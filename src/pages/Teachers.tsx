import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { teachers } from "@/data/teachers";

const Teachers = () => {
  return (
    <>
      <Helmet>
        <title>Our Teachers | Shanthipath – Holistic Wellness</title>
        <meta
          name="description"
          content="Meet our world-class yoga and wellness facilitators. Expert teachers dedicated to your holistic wellbeing."
        />
      </Helmet>
      <Layout>
        <div className="section-padding bg-cream">
          <div className="container-custom">
            <div className="max-w-3xl mb-16">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-primary font-medium tracking-widest uppercase text-sm mb-4 block"
              >
                Guided by Wisdom
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl lg:text-6xl mb-6"
              >
                Meet Our <span className="text-primary italic">Facilitators</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-lg text-muted-foreground"
              >
                Our certified facilitators integrate ancient healing wisdom with modern techniques — 
                making wellness experiential, powerful & transformative.
              </motion.p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {teachers.map((teacher, index) => (
                <motion.div
                  key={teacher.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * (index + 1) }}
                  className="group"
                >
                  <div className="relative aspect-[3/4] overflow-hidden rounded-2xl mb-6 shadow-card transition-transform duration-500 group-hover:-translate-y-2">
                    <img
                      src={teacher.image}
                      alt={teacher.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <h3 className="text-2xl mb-1">{teacher.name}</h3>
                  <p className="text-primary font-medium text-sm tracking-wide uppercase mb-3">
                    {teacher.role}
                  </p>
                  <p className="text-muted-foreground mb-4 line-clamp-3">
                    {teacher.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {teacher.specializations.map((spec) => (
                      <span
                        key={spec}
                        className="text-[10px] tracking-wider uppercase bg-sage-light text-sage-dark px-2 py-1 rounded-full font-semibold"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
};

export default Teachers;

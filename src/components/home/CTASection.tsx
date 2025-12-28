import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const CTASection = () => {
  return (
    <section className="section-padding bg-charcoal relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-primary blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-sage blur-3xl" />
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="inline-block text-primary font-medium tracking-widest uppercase text-sm mb-6">
            Begin Your Transformation
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-cream mb-6 leading-tight">
            Ready to Start Your<br />
            <span className="text-primary">Wellness Journey?</span>
          </h2>
          <p className="text-xl text-cream/70 mb-10 leading-relaxed">
            Whether you're seeking personal transformation, workplace wellness, 
            or flexible online learning—Shanthipath is here to guide you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button variant="hero" size="xl">
                Book a Consultation
                <ArrowRight size={20} />
              </Button>
            </Link>
            <Link to="/retreats">
              <Button
                variant="outline"
                size="xl"
                className="border-cream/30 text-cream hover:bg-cream hover:text-charcoal"
              >
                Explore Programs
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { PathSection } from "@/components/home/PathSection";
import { WhySection } from "@/components/home/WhySection";
import { FeaturedSection } from "@/components/home/FeaturedSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { CTASection } from "@/components/home/CTASection";
import { StructuredData } from "@/components/seo/StructuredData";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Shanthipath – Holistic Wellness | Retreats, Corporate & Online Programs</title>
        <meta
          name="description"
          content="Experience transformative wellness with Shanthipath. Explore yoga retreats, corporate wellness programs, and online classes rooted in Indian wisdom and backed by modern science."
        />
        <meta
          name="keywords"
          content="wellness retreat, yoga, meditation, corporate wellness, online yoga, holistic health, India"
        />
        <link rel="canonical" href="https://shanthipath.com" />
      </Helmet>
      <Layout>
        <StructuredData />
        <HeroSection />
        <PathSection />
        <WhySection />
        <FeaturedSection />
        <TestimonialsSection />
        <CTASection />
      </Layout>
    </>
  );
};

export default Index;

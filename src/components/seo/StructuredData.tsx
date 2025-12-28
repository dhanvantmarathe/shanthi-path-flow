import { Helmet } from "react-helmet-async";

export const StructuredData = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "YogaStudio",
    "name": "Shanthipath",
    "image": "https://shanthipath.com/shantipath_logo.jpg",
    "description": "India's Luxury Wellness & Healing Collective. Offering Yoga, Breathwork, and Sound Healing.",
    "@id": "https://shanthipath.com",
    "url": "https://shanthipath.com",
    "telephone": "+919876543210",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Bangalore",
      "addressRegion": "KA",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 12.9716,
      "longitude": 77.5946
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "00:00",
      "closes": "23:59"
    },
    "sameAs": [
      "https://www.instagram.com/shanthipath/"
    ]
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
};

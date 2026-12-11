import React from 'react';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import Contact from '../components/Contact';
import SplitSection from '../components/ui/SplitSection';
import ServiceCards from '../components/ui/ServiceCards';
import LocationCoreLinks from '../components/ui/LocationCoreLinks';
import { MapPin, PenTool, Home, Landmark } from 'lucide-react';

const Eryri: React.FC = () => {
  const eryriServices = [
    {
      title: "Holiday Let Planning",
      description: "Navigating the Park Authority's specific and strict controls on tourist accommodation and second homes.",
      linkTo: "/services/holiday-let-planning-permission",
      icon: <MapPin size={40} color="var(--color-primary)" />
    },
    {
      title: "Design & Access Statements",
      description: "Crafting the mandatory, highly detailed design justifications required for development in the National Park.",
      linkTo: "/services/design-and-access-statements",
      icon: <PenTool size={40} color="var(--color-primary)" />
    },
    {
      title: "Barn Conversions",
      description: "Securing permission for the sensitive, conservation-led conversion of traditional rural buildings.",
      linkTo: "/insights/converting-a-barn-in-wales-why-class-q-doesnt-apply",
      icon: <Home size={40} color="var(--color-primary)" />
    },
    {
      title: "Listed Building Consent",
      description: "Managing complex heritage applications for the Park's numerous historic assets.",
      linkTo: "/services/listed-building-consent-conservation",
      icon: <Landmark size={40} color="var(--color-primary)" />
    }
  ];

  return (
    <>
      <SEO
        title="Eryri (Snowdonia) Planning Consultants | Cambrian"
        description="Ex-Local Authority Principal Planner with 30+ years' experience. Specialist Eryri National Park planning consultants for LDP, heritage & homes."
        keywords="Eryri planning consultants, Snowdonia planning consultants, Planning Consultant Eryri, Town planner Snowdonia National Park"
      />
      <PageHeader
        title="Eryri (Snowdonia) Planning Consultants"
        subtitle="Navigating the Eryri Local Development Plan (LDP) within Wales's most highly protected landscape."
      />

      <SplitSection
        title="Navigating the Eryri Local Development Plan (LDP)"
        subtitle="Precision and Policy Alignment"
        content={
          <>
            <p style={{ marginBottom: '15px' }}>Eryri (Snowdonia) National Park Authority operates as its own independent Local Planning Authority under the Eryri Local Development Plan (LDP). It possesses the most restrictive planning environment in North Wales, driven by a statutory duty to conserve and enhance the natural beauty, wildlife, and cultural heritage of the area.</p>
            <p>Standard planning approaches simply will not work here. Stringent controls on design, materials, holiday accommodation, and rural development mean that poorly prepared applications are routinely refused. Success in Eryri requires absolute precision. We specialize in producing the high-level Design and Access Statements required to justify even minor developments, ensuring your proposal perfectly aligns with the Park's conservation objectives.</p>
          </>
        }
        imageSrc="/assets/images/Eryri_landscape_sunset.jpg"
        imageAlt="Eryri National Park landscape"
      />

      <section style={{ padding: '80px 0', backgroundColor: '#f4f7f6' }}>
        <div className="container" style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 15px' }}>
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <h2 style={{ fontSize: '2.5rem', color: 'var(--color-primary)' }}>Planning Services From Your Eryri Planning Consultants</h2>
            <p style={{ color: '#666', fontSize: '1.1rem', marginTop: '15px' }}>Absolute precision for Eryri National Park LDP applications.</p>
          </div>
          <ServiceCards cards={eryriServices} />
          <LocationCoreLinks locationName="Eryri (Snowdonia) National Park" />
        </div>
      </section>

      <Contact />
    </>
  );
};

export default Eryri;

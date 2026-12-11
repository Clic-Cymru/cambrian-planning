import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface LocationCoreLinksProps {
  locationName: string;
}

const CORE_SERVICES = [
  { label: 'New Housing & Land Developments', to: '/services/new-housing-developments-planning' },
  { label: 'Residential Planning Permission', to: '/services/residential-planning' },
  { label: 'Architectural & Site Plans Drawn', to: '/services/plans-drawn' },
  { label: 'Commercial Planning & Change of Use', to: '/services/commercial-planning' },
  { label: 'Full & Outline Planning Applications', to: '/services/planning-applications' },
  { label: 'PEDW Planning Appeals Specialists', to: '/services/planning-appeals' },
];

const LocationCoreLinks: React.FC<LocationCoreLinksProps> = ({ locationName }) => {
  return (
    <div
      style={{
        marginTop: '48px',
        padding: '32px',
        backgroundColor: '#ffffff',
        borderRadius: '10px',
        border: '1px solid rgba(97, 137, 208, 0.2)',
        boxShadow: '0 4px 18px rgba(0, 0, 0, 0.04)',
      }}
    >
      <h3 style={{ color: 'var(--color-primary)', fontSize: '1.35rem', marginBottom: '10px' }}>
        Core Planning &amp; Architectural Services in {locationName}
      </h3>
      <p style={{ color: '#555', fontSize: '1rem', lineHeight: 1.65, marginBottom: '20px' }}>
        Led by an Ex-Local Authority Principal Planner with 30+ years&apos; experience, we provide end-to-end planning and drawing services across {locationName}:
      </p>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '12px 20px',
        }}
      >
        {CORE_SERVICES.map((service) => (
          <Link
            key={service.to}
            to={service.to}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              color: 'var(--color-primary)',
              fontWeight: 600,
              fontSize: '0.96rem',
              textDecoration: 'none',
            }}
          >
            <ArrowRight size={16} />
            <span>{service.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default LocationCoreLinks;

import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';

const AREAS = [
  { label: 'North Wales Planning Consultants', to: '/areas-we-cover/north-wales' },
  { label: 'Isle of Anglesey Planning Consultants', to: '/areas-we-cover/isle-of-anglesey' },
  { label: 'Gwynedd Planning Consultants', to: '/areas-we-cover/gwynedd' },
  { label: 'Conwy Planning Consultants', to: '/areas-we-cover/conwy' },
  { label: 'Denbighshire Planning Consultants', to: '/areas-we-cover/denbighshire' },
  { label: 'Flintshire Planning Consultants', to: '/areas-we-cover/flintshire' },
  { label: 'Wrexham Planning Consultants', to: '/areas-we-cover/wrexham' },
  { label: 'Eryri (Snowdonia) Planning Consultants', to: '/areas-we-cover/eryri-snowdonia-national-park' },
];

const AreasWeCoverStrip: React.FC = () => {
  return (
    <section
      aria-label="Areas We Cover in North Wales"
      style={{
        padding: '56px 0',
        backgroundColor: '#f8fafc',
        borderTop: '1px solid #e2e8f0',
      }}
    >
      <div className="container" style={{ maxWidth: '1050px', margin: '0 auto', padding: '0 15px' }}>
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <h2 style={{ color: 'var(--color-primary)', fontSize: '1.85rem', marginBottom: '10px' }}>
            Local Planning Consultants Across North Wales
          </h2>
          <p style={{ color: '#555', fontSize: '1.02rem', maxWidth: '720px', margin: '0 auto' }}>
            We tailor every application to the relevant Local Development Plan (LDP), Joint Local Development Plan (JLDP), or National Park policy:
          </p>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '12px',
          }}
        >
          {AREAS.map((area) => (
            <Link
              key={area.to}
              to={area.to}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '12px 16px',
                backgroundColor: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                color: 'var(--color-primary)',
                fontWeight: 600,
                fontSize: '0.94rem',
                textDecoration: 'none',
              }}
            >
              <MapPin size={16} />
              <span>{area.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AreasWeCoverStrip;

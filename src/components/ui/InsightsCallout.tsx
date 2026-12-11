import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, FileCheck2, Ruler } from 'lucide-react';

interface CalloutLink {
  label: string;
  to: string;
}

interface InsightsCalloutProps {
  variant: 'mid' | 'end';
  eyebrow?: string;
  title: string;
  description: string;
  links?: CalloutLink[];
}

const DEFAULT_LINKS: CalloutLink[] = [
  {
    label: 'Full Planning Applications Management',
    to: '/services/planning-applications',
  },
  {
    label: 'Architectural & Site Plans Drawn',
    to: '/services/plans-drawn',
  },
  {
    label: 'Residential Planning Permission Advice',
    to: '/services/residential-planning',
  },
  {
    label: 'New Housing & Land Development Consultancy',
    to: '/services/new-housing-developments-planning',
  },
];

const InsightsCallout: React.FC<InsightsCalloutProps> = ({
  variant,
  eyebrow,
  title,
  description,
  links = DEFAULT_LINKS,
}) => {
  const isEnd = variant === 'end';

  return (
    <aside
      aria-label={title}
      style={{
        margin: isEnd ? '40px 0 10px' : '32px 0',
        padding: isEnd ? '32px' : '26px 28px',
        backgroundColor: isEnd ? '#f0f5fb' : '#f8fafc',
        border: '1px solid rgba(97, 137, 208, 0.25)',
        borderLeft: `4px solid ${isEnd ? 'var(--color-primary)' : 'var(--color-accent)'}`,
        borderRadius: '10px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
        {isEnd ? (
          <FileCheck2 size={20} color="var(--color-primary)" />
        ) : (
          <Compass size={20} color="var(--color-accent)" />
        )}
        <span
          style={{
            fontSize: '0.82rem',
            fontWeight: 700,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            color: 'var(--color-primary)',
          }}
        >
          {eyebrow || (isEnd ? 'Planning Feasibility & Full Application Support' : 'Need a Feasibility Appraisal or Drawings?')}
        </span>
      </div>

      <h3 style={{ color: 'var(--color-primary)', fontSize: isEnd ? '1.45rem' : '1.25rem', marginBottom: '10px' }}>
        {title}
      </h3>
      <p style={{ fontSize: '1.02rem', lineHeight: 1.7, color: '#334155', marginBottom: '18px' }}>
        {description}
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
          gap: '10px 18px',
        }}
      >
        {links.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              color: 'var(--color-primary)',
              fontWeight: 600,
              fontSize: '0.96rem',
              textDecoration: 'none',
              padding: '6px 0',
            }}
          >
            <ArrowRight size={16} />
            <span>{item.label}</span>
          </Link>
        ))}
      </div>

      {isEnd && (
        <div style={{ marginTop: '18px', paddingTop: '16px', borderTop: '1px solid rgba(97, 137, 208, 0.2)', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.95rem', color: '#475569' }}>
          <Ruler size={16} color="var(--color-primary)" />
          <span>
            Led by an Ex-Local Authority Principal Planner with 30+ years&apos; experience across North Wales.
          </span>
        </div>
      )}
    </aside>
  );
};

export default InsightsCallout;

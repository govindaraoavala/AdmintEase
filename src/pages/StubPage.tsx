import { Link } from 'react-router-dom';

interface StubProps {
  title: string;
  icon: string;
  desc: string;
  linkTo?: string;
  linkLabel?: string;
}

export default function StubPage({ title, icon, desc, linkTo, linkLabel }: StubProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', gap: 16, textAlign: 'center', animation: 'fadeIn 0.3s ease' }}>
      <div style={{ fontSize: 52 }}>{icon}</div>
      <h1 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)' }}>{title}</h1>
      <p style={{ fontSize: 14, color: 'var(--text-secondary)', maxWidth: 360 }}>{desc}</p>
      {linkTo && (
        <Link to={linkTo} className="btn btn-primary">
          {linkLabel}
        </Link>
      )}
    </div>
  );
}

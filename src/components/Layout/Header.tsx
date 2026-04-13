import { Link } from '@tanstack/react-router';
import './Header.css';

export function Header() {
  return (
    <header style={{ padding: '1rem', borderBottom: '1px solid #17181aa1' }}>
      <Link to="/" style={{ fontWeight: 700, textDecoration: 'none', color: '#111827' }}>
      <h2 className="hero-title">
          d<em>Icons</em>
        </h2>
      </Link>
    </header>
  );
}

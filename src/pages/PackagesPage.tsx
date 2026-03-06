import { Link } from 'react-router-dom';

export function PackagesPage() {
    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '140px 24px', textAlign: 'center' }}>
            <h1 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(32px, 5vw, 48px)', color: 'var(--cream)', marginBottom: '16px' }}>Packages</h1>
            <p style={{ fontFamily: 'var(--sans)', fontSize: '15px', color: 'var(--text-secondary)', fontWeight: 300, marginBottom: '32px' }}>Coming Soon</p>
            <Link to="/" style={{ fontFamily: 'var(--mono)', fontSize: '11px', color: 'var(--copper)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                &larr; Back to Home
            </Link>
        </div>
    );
}

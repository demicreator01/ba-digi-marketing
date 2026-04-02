import { Link } from 'react-router-dom';
import { ScrollReveal } from '../shared/ScrollReveal';
import './PackagesPreview.css';

export function PackagesPreview() {
    return (
        <section className="packages-section" id="packages-preview">
            <ScrollReveal>
                <div className="section-label">PACKAGES</div>
                <h2 className="section-title">
                    Scoped. Structured. <em>Delivered.</em>
                </h2>
                <p className="section-sub">
                    Every package is fixed-scope with defined deliverables. No open-ended retainers. No hourly billing surprises.
                </p>
            </ScrollReveal>

            <ScrollReveal>
                <div className="packages-grid">
                    <div className="package-card">
                        <h3 className="tier-name">Foundation</h3>
                        <div className="tier-scope">Single service. Foundation-level delivery.</div>
                        <p className="tier-desc">Essential digital presence. A custom landing page or basic website designed to convert.</p>
                    </div>
                    <div className="package-card">
                        <h3 className="tier-name">Growth</h3>
                        <div className="tier-scope">Two combined services. Integrated delivery.</div>
                        <p className="tier-desc">Comprehensive web design, CMS integration, and foundational on-page SEO setup.</p>
                    </div>
                    <div className="package-card featured">
                        <div className="popular-badge">POPULAR</div>
                        <h3 className="tier-name">Premium</h3>
                        <div className="tier-scope">Full-stack: design, build, and marketing.</div>
                        <p className="tier-desc">Full-scale digital transformation. Custom web platform, advanced SEO, and initial marketing campaign.</p>
                    </div>
                    <div className="package-card">
                        <h3 className="tier-name">Enterprise</h3>
                        <div className="tier-scope">Bespoke scope. Dedicated team.</div>
                        <p className="tier-desc">Dedicated ongoing support, multi-channel marketing, and continuous optimization.</p>
                    </div>
                </div>

                <div className="packages-actions">
                    <Link to="/packages" className="pkg-link primary">See all packages &rarr;</Link>
                    <Link to="/packages#configurator" className="pkg-link secondary">Not sure which? Get a recommendation &rarr;</Link>
                </div>
            </ScrollReveal>
        </section>
    );
}

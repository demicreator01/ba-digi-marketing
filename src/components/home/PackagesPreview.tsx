import { Link } from 'react-router-dom';
import { ScrollReveal } from '../shared/ScrollReveal';
import './PackagesPreview.css';

export function PackagesPreview() {
    return (
        <section className="packages-section" id="packages-preview">
            <ScrollReveal>
                <div className="section-label">PACKAGES</div>
                <h2 className="section-title">
                    Transparent. Structured. <em>Real.</em>
                </h2>
                <p className="section-sub">
                    Clear deliverables, no hidden costs. Our packages are designed to provide maximum value for serious businesses.
                </p>
            </ScrollReveal>

            <ScrollReveal>
                <div className="packages-grid">
                    <div className="package-card">
                        <div className="tier-from">STARTING FROM</div>
                        <div className="tier-price">£3,000</div>
                        <h3 className="tier-name">Foundation</h3>
                        <p className="tier-desc">Essential digital presence. A custom landing page or basic website designed to convert.</p>
                    </div>
                    <div className="package-card">
                        <div className="tier-from">STARTING FROM</div>
                        <div className="tier-price">£5,000</div>
                        <h3 className="tier-name">Growth</h3>
                        <p className="tier-desc">Comprehensive web design, CMS integration, and foundational on-page SEO setup.</p>
                    </div>
                    <div className="package-card featured">
                        <div className="popular-badge">POPULAR</div>
                        <div className="tier-from">STARTING FROM</div>
                        <div className="tier-price">£10,000</div>
                        <h3 className="tier-name">Premium</h3>
                        <p className="tier-desc">Full-scale digital transformation. Custom web platform, advanced SEO, and initial marketing campaign.</p>
                    </div>
                    <div className="package-card">
                        <div className="tier-from">CUSTOM RETAINER</div>
                        <div className="tier-price">Bespoke</div>
                        <h3 className="tier-name">Enterprise</h3>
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

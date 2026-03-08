import { ScrollReveal } from '../shared/ScrollReveal';
import './BuildSection.css';

export function BuildSection() {
    return (
        <section className="service-section" id="build">
            <ScrollReveal>
                <div className="pillar-section-header">
                    <div className="pillar-label-col">
                        <div className="pillar-accent-line copper"></div>
                        <div className="pillar-name-large">Build</div>
                        <div className="pillar-number">02</div>
                    </div>

                    <div className="pillar-header-right">
                        <h2 className="pillar-heading">We Engineer the Foundation.</h2>
                        <p className="pillar-intro">
                            Everything we design gets built properly. Custom websites, e-commerce platforms, and technical infrastructure — performance-optimised, integrated, and ready to scale from day one.
                        </p>
                    </div>
                </div>
            </ScrollReveal>

            <div className="service-cards">
                <ScrollReveal threshold={0.08} className="reveal-d1">
                    <div className="service-card copper-card">
                        <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="var(--copper)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                            <line x1="8" y1="21" x2="16" y2="21"></line>
                            <line x1="12" y1="17" x2="12" y2="21"></line>
                        </svg>
                        <h3 className="service-name">Custom Web Development</h3>
                        <p className="service-desc">
                            Custom-designed, performance-optimised websites built to convert visitors into clients. From focused landing pages to full multi-page platforms — engineered properly, not templated.
                        </p>
                        <ul className="service-capabilities">
                            <li>Custom design & development</li>
                            <li>CMS integration & management</li>
                            <li>Performance optimisation</li>
                            <li>Mobile-first responsive builds</li>
                            <li>Accessibility & Core Web Vitals</li>
                        </ul>
                    </div>
                </ScrollReveal>

                <ScrollReveal threshold={0.08} className="reveal-d2">
                    <div className="service-card copper-card">
                        <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="var(--copper)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                            <line x1="3" y1="6" x2="21" y2="6"></line>
                            <path d="M16 10a4 4 0 0 1-8 0"></path>
                        </svg>
                        <h3 className="service-name">E-Commerce & Platform Solutions</h3>
                        <p className="service-desc">
                            Online stores and product platforms built to sell. Payment integration, inventory management, and checkout flows designed to maximise conversions and minimise friction.
                        </p>
                        <ul className="service-capabilities">
                            <li>E-commerce store development</li>
                            <li>Payment gateway integration</li>
                            <li>Product catalogue & inventory</li>
                            <li>Checkout & conversion optimisation</li>
                            <li>Platform migration & upgrades</li>
                        </ul>
                    </div>
                </ScrollReveal>

                <ScrollReveal threshold={0.08} className="reveal-d3">
                    <div className="service-card copper-card">
                        <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="var(--copper)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="16 18 22 12 16 6"></polyline>
                            <polyline points="8 6 2 12 8 18"></polyline>
                        </svg>
                        <h3 className="service-name">Technical SEO & Integration</h3>
                        <p className="service-desc">
                            A site that looks great but can't be found is only half-built. We lay the technical SEO foundations on every project and connect the tools your business runs on.
                        </p>
                        <ul className="service-capabilities">
                            <li>Technical SEO audit & setup</li>
                            <li>Schema markup & structured data</li>
                            <li>Third-party integrations & APIs</li>
                            <li>Analytics & tracking setup</li>
                            <li>Site speed & Core Web Vitals</li>
                        </ul>
                    </div>
                </ScrollReveal>
            </div>
        </section>
    );
}

import { ScrollReveal } from '../shared/ScrollReveal';
import './ScaleSection.css';

export function ScaleSection() {
    return (
        <section className="service-section" id="scale">
            <ScrollReveal>
                <div className="pillar-section-header">
                    <div className="pillar-label-col">
                        <div className="pillar-accent-line emerald"></div>
                        <div className="pillar-name-large emerald-text">Scale</div>
                        <div className="pillar-number">03</div>
                    </div>

                    <div className="pillar-header-right">
                        <h2 className="pillar-heading">We Amplify What We Build.</h2>
                        <p className="pillar-intro">
                            Once the foundation exists, the work is to grow it. Strategy-led marketing across SEO, paid media, social, and full campaign delivery — with data behind every decision and clear results at every stage.
                        </p>
                    </div>
                </div>
            </ScrollReveal>

            <div className="service-cards">
                <ScrollReveal threshold={0.08} className="reveal-d1">
                    <div className="service-card emerald-card">
                        <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="var(--emerald)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10"></circle>
                            <line x1="2" y1="12" x2="22" y2="12"></line>
                            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                        </svg>
                        <h3 className="service-name">Search Engine Marketing</h3>
                        <p className="service-desc">
                            Organic and paid search working together. SEO builds the long-term foundation; PPC puts you in front of the right audience now. We manage both as one integrated strategy.
                        </p>
                        <ul className="service-capabilities emerald-caps">
                            <li>SEO strategy & execution</li>
                            <li>Google Ads (Search & Display)</li>
                            <li>Keyword research & content planning</li>
                            <li>Technical SEO audits</li>
                            <li>Ranking & traffic reporting</li>
                        </ul>
                    </div>
                </ScrollReveal>

                <ScrollReveal threshold={0.08} className="reveal-d2">
                    <div className="service-card emerald-card">
                        <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="var(--emerald)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                            <polyline points="17 6 23 6 23 12"></polyline>
                        </svg>
                        <h3 className="service-name">Social Media & Paid Campaigns</h3>
                        <p className="service-desc">
                            Paid performance across Meta, LinkedIn, and beyond. Every pound tracked, every campaign optimised — creative, targeting, and budget managed as a single operation.
                        </p>
                        <ul className="service-capabilities emerald-caps">
                            <li>Meta Ads (Facebook & Instagram)</li>
                            <li>LinkedIn campaigns</li>
                            <li>Social media management</li>
                            <li>Retargeting & remarketing</li>
                            <li>A/B testing & creative iteration</li>
                        </ul>
                    </div>
                </ScrollReveal>

                <ScrollReveal threshold={0.08} className="reveal-d3">
                    <div className="service-card emerald-card">
                        <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="var(--emerald)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="20" x2="18" y2="10"></line>
                            <line x1="12" y1="20" x2="12" y2="4"></line>
                            <line x1="6" y1="20" x2="6" y2="14"></line>
                        </svg>
                        <h3 className="service-name">Conversion & Analytics</h3>
                        <p className="service-desc">
                            Traffic means nothing without results. We track what matters, remove what's leaking, and continuously optimise toward the number that actually moves your business.
                        </p>
                        <ul className="service-capabilities emerald-caps">
                            <li>Conversion rate optimisation (CRO)</li>
                            <li>Analytics setup & reporting</li>
                            <li>Funnel design & optimisation</li>
                            <li>Landing page testing</li>
                            <li>Monthly performance reviews</li>
                        </ul>
                    </div>
                </ScrollReveal>
            </div>
        </section>
    );
}

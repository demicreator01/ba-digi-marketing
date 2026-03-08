import { ScrollReveal } from '../shared/ScrollReveal';
import './DesignSection.css';

export function DesignSection() {
    return (
        <section className="service-section" id="design">
            <ScrollReveal>
                <div className="pillar-section-header">
                    <div className="pillar-label-col">
                        <div className="pillar-accent-line cream"></div>
                        <div className="pillar-name-large cream-text">Design</div>
                        <div className="pillar-number">01</div>
                    </div>

                    <div className="pillar-header-right">
                        <h2 className="pillar-heading">We Shape the Perception.</h2>
                        <p className="pillar-intro">
                            Before anything is built or launched, the foundation is set here. Brand identity, visual language, interface design, and the words that make it all land — crafted to create the right impression at every touchpoint.
                        </p>
                    </div>
                </div>
            </ScrollReveal>

            <div className="service-cards">
                <ScrollReveal threshold={0.08} className="reveal-d1">
                    <div className="service-card cream-card">
                        <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="var(--cream)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="3"></circle>
                            <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"></path>
                        </svg>
                        <h3 className="service-name">Brand Strategy & Identity</h3>
                        <p className="service-desc">
                            Your brand is the first thing people feel before they read a word. We build the strategy, the identity, and the visual system that makes that feeling deliberate.
                        </p>
                        <ul className="service-capabilities">
                            <li>Brand positioning & messaging</li>
                            <li>Logo & visual identity</li>
                            <li>Colour, typography & style guides</li>
                            <li>Brand voice & tone</li>
                            <li>Competitor & audience research</li>
                        </ul>
                    </div>
                </ScrollReveal>

                <ScrollReveal threshold={0.08} className="reveal-d2">
                    <div className="service-card cream-card">
                        <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="var(--cream)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="3" width="7" height="7"></rect>
                            <rect x="14" y="3" width="7" height="7"></rect>
                            <rect x="14" y="14" width="7" height="7"></rect>
                            <rect x="3" y="14" width="7" height="7"></rect>
                        </svg>
                        <h3 className="service-name">Graphic & Presentation Design</h3>
                        <p className="service-desc">
                            From social media assets to investor pitch decks — visuals that communicate clearly and look considered, whether they live on a screen or in a boardroom.
                        </p>
                        <ul className="service-capabilities">
                            <li>Social media assets & templates</li>
                            <li>Ad creatives & marketing collateral</li>
                            <li>Investor pitch decks</li>
                            <li>Company & sales presentations</li>
                            <li>Data visualisation</li>
                        </ul>
                    </div>
                </ScrollReveal>

                <ScrollReveal threshold={0.08} className="reveal-d3">
                    <div className="service-card cream-card">
                        <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="var(--cream)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 20h9"></path>
                            <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
                        </svg>
                        <h3 className="service-name">UI/UX Design & Copywriting</h3>
                        <p className="service-desc">
                            Interfaces that feel intuitive. Copy that sounds like a person, not a pitch deck. Both disciplines working together so the words and the design tell the same story.
                        </p>
                        <ul className="service-capabilities">
                            <li>UI design & wireframing</li>
                            <li>User experience flows</li>
                            <li>Website & landing page copy</li>
                            <li>Content strategy</li>
                            <li>Email & campaign copy</li>
                        </ul>
                    </div>
                </ScrollReveal>
            </div>
        </section>
    );
}

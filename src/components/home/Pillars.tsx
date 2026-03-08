import { ScrollReveal } from '../shared/ScrollReveal';
import './Pillars.css';

export function Pillars() {
    return (
        <section className="pillars-section" id="pillars">
            <ScrollReveal>
                <div className="section-label">WHAT WE DO</div>
                <h2 className="section-title">One Agency. Three Disciplines.</h2>
                <p className="section-sub">
                    We bring creative vision and engineering precision together to design, build, and scale digital experiences that matter.
                </p>
            </ScrollReveal>

            <div className="pillars-grid">
                <ScrollReveal className="pillar-card">
                    <div className="pillar-line design"></div>
                    <h3>DESIGN</h3>
                    <div className="tagline">Creative that resonates.</div>
                    <ul className="services">
                        <li>Brand Strategy &amp; Identity</li>
                        <li>Graphic &amp; Presentation Design</li>
                        <li>UI/UX Design</li>
                        <li>Copywriting &amp; Content Production</li>
                    </ul>
                </ScrollReveal>

                <ScrollReveal className="pillar-card">
                    <div className="pillar-line build"></div>
                    <h3>BUILD</h3>
                    <div className="tagline">Foundations that scale.</div>
                    <ul className="services">
                        <li>Custom Web Development</li>
                        <li>E-Commerce Solutions</li>
                        <li>Platform Integration</li>
                        <li>Technical SEO</li>
                    </ul>
                </ScrollReveal>

                <ScrollReveal className="pillar-card">
                    <div className="pillar-line scale"></div>
                    <h3>SCALE</h3>
                    <div className="tagline">Data-driven performance.</div>
                    <ul className="services">
                        <li>Search Engine Marketing (SEO/PPC)</li>
                        <li>Social Media Campaigns</li>
                        <li>Conversion Optimization</li>
                        <li>Analytics &amp; Reporting</li>
                    </ul>
                </ScrollReveal>
            </div>
        </section>
    );
}

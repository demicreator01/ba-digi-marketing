import { ScrollReveal } from '../shared/ScrollReveal';
import './Pillars.css';

export function Pillars() {
    return (
        <section className="pillars-section">
            <ScrollReveal>
                <div className="section-label">WHAT WE DO</div>
                <h2 className="section-title">One Agency. Three Disciplines.</h2>
                <p className="section-sub">
                    We bring engineering precision and creative insight together to build, grow, and launch digital experiences that matter.
                </p>
            </ScrollReveal>

            <div className="pillars-grid">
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
                    <div className="pillar-line grow"></div>
                    <h3>GROW</h3>
                    <div className="tagline">Data-driven performance.</div>
                    <ul className="services">
                        <li>Search Engine Marketing (SEO/PPC)</li>
                        <li>Social Media Campaigns</li>
                        <li>Conversion Optimization</li>
                        <li>Analytics & Reporting</li>
                    </ul>
                </ScrollReveal>

                <ScrollReveal className="pillar-card">
                    <div className="pillar-line launch"></div>
                    <h3>LAUNCH</h3>
                    <div className="tagline">Creative that resonates.</div>
                    <ul className="services">
                        <li>Brand Strategy & Identity</li>
                        <li>UI/UX Design</li>
                        <li>Copywriting & Content Production</li>
                        <li>Go-To-Market Campaigns</li>
                    </ul>
                </ScrollReveal>
            </div>
        </section>
    );
}

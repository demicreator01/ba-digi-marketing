import { ScrollReveal } from '../shared/ScrollReveal';
import './ProofOfCraft.css';

export function ProofOfCraft() {
    return (
        <section className="proof-section">
            <ScrollReveal>
                <div className="section-label">OUR WORK</div>
                <h2 className="section-title">
                    Every project is a proof of concept.<br />
                    <em>For what we'd build for you.</em>
                </h2>
            </ScrollReveal>

            <ScrollReveal>
                <div className="proof-grid">
                    <div className="proof-card">
                        <div className="proof-texture"></div>
                        <span className="proof-label">Website</span>
                    </div>
                    <div className="proof-card">
                        <div className="proof-texture"></div>
                        <span className="proof-label">Campaign</span>
                    </div>
                    <div className="proof-card">
                        <div className="proof-texture"></div>
                        <span className="proof-label">Social</span>
                    </div>
                    <div className="proof-card">
                        <div className="proof-texture"></div>
                        <span className="proof-label">Presentation</span>
                    </div>
                </div>

                <p className="proof-note">
                    Portfolio pieces will be added with your approval.
                </p>
            </ScrollReveal>
        </section>
    );
}

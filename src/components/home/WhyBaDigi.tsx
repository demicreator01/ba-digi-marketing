import { ScrollReveal } from '../shared/ScrollReveal';
import './WhyBaDigi.css';

export function WhyBaDigi() {
    return (
        <section className="why-section" id="why-ba-digi">
            <ScrollReveal>
                <div className="section-label">WHY BA DIGI</div>

                <div className="why-layout">
                    <div className="why-left">
                        <div className="why-row">
                            <h4>Strategy before execution.</h4>
                            <p>We don't just build, we plan. Every decision is grounded in commercial reality.</p>
                        </div>
                        <div className="why-row">
                            <h4>Senior talent only.</h4>
                            <p>You work directly with the experts who actually do the work. No account managers.</p>
                        </div>
                        <div className="why-row">
                            <h4>Fixed-scope. No surprises.</h4>
                            <p>No open-ended retainers, no hourly billing. Every engagement has a defined scope and clear deliverables from day one.</p>
                        </div>
                        <div className="why-row">
                            <h4>Obsessive quality.</h4>
                            <p>We care about the details because the details drive the outcome.</p>
                        </div>
                    </div>

                    <div className="why-right">
                        <div className="why-panel">
                            <p>
                                We're not a freelancer marketplace. We're not a volume agency. <br /><br />
                                <span className="highlight">We're a focused creative studio that builds things properly.</span>
                            </p>
                        </div>
                    </div>
                </div>
            </ScrollReveal>
        </section>
    );
}

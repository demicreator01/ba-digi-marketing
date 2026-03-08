import { ScrollReveal } from '../shared/ScrollReveal';
import './ProcessSection.css';

export function ProcessSection() {
    return (
        <section className="process-section" id="process">
            <ScrollReveal>
                <div className="process-header">
                    <span className="label">How We Work</span>
                    <h2 className="process-title">Predictable. Transparent. Delivered.</h2>
                    <p className="process-sub">
                        A clear process means no surprises. You know exactly what happens, when it happens, and what you'll receive at every stage.
                    </p>
                </div>
            </ScrollReveal>

            <div className="process-timeline">
                <ScrollReveal threshold={0.08} className="reveal-d1">
                    <div className="process-step">
                        <div className="process-node-row">
                            <div className="process-node">
                                <span className="process-node-num">01</span>
                            </div>
                        </div>
                        <h3 className="process-step-name">Discovery</h3>
                        <p className="process-step-desc">
                            We listen first. Map the landscape, understand your goals, your audience, and your competition before touching a pixel.
                        </p>
                        <div className="process-step-tag">Week 1</div>
                    </div>
                </ScrollReveal>

                <ScrollReveal threshold={0.08} className="reveal-d2">
                    <div className="process-step">
                        <div className="process-node-row">
                            <div className="process-node">
                                <span className="process-node-num">02</span>
                            </div>
                        </div>
                        <h3 className="process-step-name">Strategy</h3>
                        <p className="process-step-desc">
                            Define the approach, channels, timeline, and budget. You approve the full plan before anything is built or spent.
                        </p>
                        <div className="process-step-tag">Week 1–2</div>
                    </div>
                </ScrollReveal>

                <ScrollReveal threshold={0.08} className="reveal-d3">
                    <div className="process-step">
                        <div className="process-node-row">
                            <div className="process-node">
                                <span className="process-node-num">03</span>
                            </div>
                        </div>
                        <h3 className="process-step-name">Execution</h3>
                        <p className="process-step-desc">
                            Build, launch, manage. Regular check-ins, full visibility into progress. No disappearing acts, no vague updates.
                        </p>
                        <div className="process-step-tag">Ongoing</div>
                    </div>
                </ScrollReveal>

                <ScrollReveal threshold={0.08} className="reveal-d4">
                    <div className="process-step">
                        <div className="process-node-row">
                            <div className="process-node">
                                <span className="process-node-num">04</span>
                            </div>
                        </div>
                        <h3 className="process-step-name">Results</h3>
                        <p className="process-step-desc">
                            Measure, report, refine. A clear picture of what was delivered, what performed, and what comes next.
                        </p>
                        <div className="process-step-tag">End of project</div>
                    </div>
                </ScrollReveal>
            </div>
        </section>
    );
}

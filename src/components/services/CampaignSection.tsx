import { ScrollReveal } from '../shared/ScrollReveal';
import './CampaignSection.css';

export function CampaignSection() {
    return (
        <section className="campaign-delivery-section" id="campaign-delivery">
            <ScrollReveal threshold={0.08}>
                <div className="campaign-delivery-card">
                    <div className="campaign-delivery-inner">
                        <div className="campaign-left">
                            <div className="campaign-eyebrow">Full Campaign Delivery</div>
                            <h3 className="campaign-name">We Orchestrate the Full Play.</h3>
                            <p className="campaign-desc">
                                End-to-end campaign delivery — strategy through to results. We handle creative, channels, budget allocation, launch, and continuous optimisation. One brief. Full execution. Clear outcomes.
                            </p>
                            <ul className="campaign-capabilities">
                                <li>Campaign strategy</li>
                                <li>Creative direction</li>
                                <li>Multi-channel management</li>
                                <li>Budget allocation</li>
                                <li>Launch coordination</li>
                                <li>Performance reporting</li>
                                <li>Ongoing optimisation</li>
                                <li>Post-campaign analysis</li>
                            </ul>
                        </div>

                        <div className="campaign-right">
                            <div className="campaign-flow-label">Campaign flow</div>
                            <div className="campaign-flow">
                                <div className="flow-step">
                                    <div className="flow-node">01</div>
                                    <div className="flow-label">Strategy &amp;<br />Brief</div>
                                </div>
                                <div className="flow-step">
                                    <div className="flow-node">02</div>
                                    <div className="flow-label">Creative &amp;<br />Assets</div>
                                </div>
                                <div className="flow-step">
                                    <div className="flow-node">03</div>
                                    <div className="flow-label">Launch &amp;<br />Activate</div>
                                </div>
                                <div className="flow-step">
                                    <div className="flow-node">04</div>
                                    <div className="flow-label">Optimise</div>
                                </div>
                                <div className="flow-step">
                                    <div className="flow-node">05</div>
                                    <div className="flow-label">Report &amp;<br />Refine</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </ScrollReveal>
        </section>
    );
}

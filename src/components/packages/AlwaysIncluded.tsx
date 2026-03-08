import { ScrollReveal } from '../shared/ScrollReveal';
import './AlwaysIncluded.css';

export function AlwaysIncluded() {
    return (
        <section className="always-section" id="always-included">
            <ScrollReveal>
                <div className="section-header" style={{ textAlign: 'center' }}>
                    <span className="label" style={{ display: 'block', margin: '0 auto 20px', textAlign: 'center' }}>Every Package</span>
                    <h2 className="section-title" style={{ textAlign: 'center' }}>
                        What's always included,<br />
                        <em>regardless of tier.</em>
                    </h2>
                </div>
            </ScrollReveal>

            <div className="always-grid">
                <ScrollReveal className="reveal-d1">
                    <div className="always-card">
                        <svg className="always-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                        </svg>
                        <h3 className="always-name">Dedicated point of contact</h3>
                        <p className="always-desc">
                            One person responsible for your project. No account managers passing you around.
                        </p>
                    </div>
                </ScrollReveal>

                <ScrollReveal className="reveal-d2">
                    <div className="always-card">
                        <svg className="always-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
                        </svg>
                        <h3 className="always-name">Clear project timeline</h3>
                        <p className="always-desc">
                            A written timeline agreed before work starts. You know exactly when things land.
                        </p>
                    </div>
                </ScrollReveal>

                <ScrollReveal className="reveal-d3">
                    <div className="always-card">
                        <svg className="always-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                        </svg>
                        <h3 className="always-name">Full documentation</h3>
                        <p className="always-desc">
                            Everything handed over properly. Assets, credentials, guides — all yours at the end.
                        </p>
                    </div>
                </ScrollReveal>

                <ScrollReveal className="reveal-d4">
                    <div className="always-card">
                        <svg className="always-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
                        </svg>
                        <h3 className="always-name">Post-delivery support</h3>
                        <p className="always-desc">
                            We don't disappear after delivery. Support period is built into every package.
                        </p>
                    </div>
                </ScrollReveal>
            </div>
        </section>
    );
}

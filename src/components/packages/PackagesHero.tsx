import './PackagesHero.css';

export function PackagesHero() {
    return (
        <section className="hero" id="packages-hero">
            <div className="hero-inner">
                <span className="hero-tag">Pricing & Packages</span>
                <h1>
                    Transparent Pricing.<br />
                    <em>Structured Delivery.</em>
                </h1>
                <p className="hero-sub">
                    Every package is scoped, priced, and delivered with full clarity. No hourly surprises. No scope creep. Just clear work at a clear price.
                </p>
            </div>
            <div className="hero-bottom-line"></div>
        </section>
    );
}

import './ServicesHero.css';

export function ServicesHero() {
    return (
        <section className="services-hero" id="services-hero">
            <div className="services-hero-bottom-line"></div>
            <div className="services-hero-inner">
                <span className="services-hero-tag">Our Services</span>

                <div className="services-hero-pillars">
                    <span className="services-hero-pillar-word cream">Design</span>
                    <span className="services-hero-pillar-sep">·</span>
                    <span className="services-hero-pillar-word copper">Build</span>
                    <span className="services-hero-pillar-sep">·</span>
                    <span className="services-hero-pillar-word emerald">Scale</span>
                </div>

                <p className="services-hero-sub">
                    Three disciplines. One infrastructure. Every project follows this logic — designed with intention, built from the ground up, scaled with precision.
                </p>
            </div>
        </section>
    );
}

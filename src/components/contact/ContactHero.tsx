import './ContactHero.css';

export function ContactHero() {
    return (
        <section className="contact-hero" id="contact-hero">
            <div className="contact-hero-inner">
                <span className="contact-hero-tag">Get in Touch</span>
                <h1 className="contact-hero-title">
                    Let's Talk About<br />
                    <em>Your Project.</em>
                </h1>
                <p className="contact-hero-sub">
                    Whether you're ready to start or just exploring — we're here. Tell us what you're working on and we'll tell you exactly how we'd approach it.
                </p>
            </div>
            <div className="contact-hero-bottom-line"></div>
        </section>
    );
}

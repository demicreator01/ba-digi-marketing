import { Link } from 'react-router-dom';
import { ScrollReveal } from '../shared/ScrollReveal';
import './TierCards.css';

export function TierCards() {
    const tiers = [
        {
            from: "Starting from",
            price: "£3,000",
            name: "Starter",
            target: "New brands & small businesses",
            desc: "A focused digital foundation. One core service, delivered properly. The right place to start when you need to establish your presence without overextending.",
            includes: [
                "One core service (web, design, or marketing)",
                "Strategy session & brief alignment",
                "Up to 2 revision rounds",
                "Delivery within 3–4 weeks",
                "Post-delivery support (2 weeks)"
            ],
            featured: false
        },
        {
            from: "Starting from",
            price: "£5,000",
            name: "Growth",
            target: "Businesses ready to scale",
            desc: "Two integrated services working together. Website plus marketing, or design plus advertising — combined into a single coordinated delivery.",
            includes: [
                "Two combined services",
                "Full strategy & planning phase",
                "CMS integration included",
                "Up to 3 revision rounds",
                "Delivery within 4–6 weeks",
                "Post-delivery support (4 weeks)"
            ],
            featured: false
        },
        {
            badge: "Most Popular",
            from: "Starting from",
            price: "£10,000",
            name: "Premium",
            target: "Established businesses",
            desc: "Full-stack digital transformation. Custom platform, advanced SEO, initial marketing campaign — everything working as one system from day one.",
            includes: [
                "Full web platform (custom design + dev)",
                "Advanced SEO foundations",
                "Initial marketing campaign included",
                "Brand identity assets",
                "Unlimited revisions",
                "Delivery within 6–10 weeks",
                "90-day post-delivery support"
            ],
            featured: true
        },
        {
            from: "Custom retainer",
            price: "£20,000+",
            name: "Enterprise",
            target: "Large-scale & ongoing projects",
            desc: "Dedicated team, ongoing management, multi-channel execution. Built for organisations that need continuous high-performance digital output.",
            includes: [
                "Dedicated account team",
                "Full multi-channel marketing",
                "Monthly strategy & reporting",
                "Priority turnaround times",
                "Bespoke scope & deliverables",
                "Ongoing optimisation",
                "Quarterly business reviews"
            ],
            featured: false
        }
    ];

    return (
        <section className="section" id="tiers">
            <ScrollReveal>
                <div className="section-header">
                    <span className="label">Choose Your Tier</span>
                    <h2 className="section-title">Four tiers. One standard.</h2>
                    <p className="section-sub">
                        Every tier delivers the same quality of thinking and execution — the difference is scope, depth, and scale.
                    </p>
                </div>
            </ScrollReveal>

            <ScrollReveal className="reveal-d1">
                <div className="tiers-grid">
                    {tiers.map((tier) => (
                        <div key={tier.name} className={`tier-card ${tier.featured ? 'featured' : ''}`}>
                            {tier.badge && (
                                <div className="tier-badge">{tier.badge}</div>
                            )}
                            <span className="tier-from">{tier.from}</span>
                            <div className="tier-price">{tier.price}</div>
                            <div className="tier-name">{tier.name}</div>
                            <div className="tier-target">{tier.target}</div>
                            <div className="tier-desc">{tier.desc}</div>

                            <ul className="tier-includes">
                                {tier.includes.map((item, idx) => (
                                    <li key={idx}>{item}</li>
                                ))}
                            </ul>

                            <Link to={`/contact?package=${tier.name}`} className="tier-cta">
                                Get a proposal &rarr;
                            </Link>
                        </div>
                    ))}
                </div>
            </ScrollReveal>
        </section>
    );
}

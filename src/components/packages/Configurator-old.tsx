import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ScrollReveal } from '../shared/ScrollReveal';
import './Configurator.css';

interface ResultData {
    tier: string;
    price: string;
    reason: string;
    includes: string[];
}

export function Configurator() {
    const [currentStep, setCurrentStep] = useState(1);
    const [answers, setAnswers] = useState({
        q1: null as string | null,
        q2: null as string | null,
        q3: null as string | null,
        q4: null as string | null,
        q4Budget: null as string | null,
        q5: 0
    });
    const [q5Selections, setQ5Selections] = useState<string[]>([]);
    const [showResult, setShowResult] = useState(false);
    const [result, setResult] = useState<ResultData | null>(null);

    const q1Options = [
        { label: "A website or digital presence", score: 1 },
        { label: "Marketing & advertising", score: 2 },
        { label: "Design & creative assets", score: 1 },
        { label: "A full campaign — everything working together", score: 4 },
        { label: "Not sure yet — I need guidance", score: 2 }
    ];

    const q2Options = [
        { label: "Just starting out — building from scratch", score: 1 },
        { label: "Established — need to grow and improve", score: 2 },
        { label: "Scaling fast — need infrastructure to match", score: 3 },
        { label: "Large / enterprise — complex requirements", score: 4 }
    ];

    const q3Options = [
        { label: "This month — as soon as possible", score: 1 },
        { label: "Within 1–3 months", score: 2 },
        { label: "Within 3–6 months", score: 3 },
        { label: "Flexible — when the time is right", score: 2 }
    ];

    const q4Options = [
        { label: "Under £3,000", score: 1, key: "under3k" },
        { label: "£3,000–£5,000", score: 2, key: "3to5k" },
        { label: "£5,000–£10,000", score: 3, key: "5to10k" },
        { label: "£10,000–£20,000", score: 4, key: "10to20k" },
        { label: "£20,000+", score: 5, key: "over20k" }
    ];

    const q5Options = [
        { label: "Website development", score: 1 },
        { label: "Digital marketing", score: 1 },
        { label: "Online advertising", score: 1 },
        { label: "Traffic generation", score: 1 },
        { label: "Marketing campaigns", score: 2 },
        { label: "Graphic design", score: 1 },
        { label: "Presentation design", score: 1 }
    ];

    const confidenceMessages = {
        Starter: [
            "A focused start is the smartest move. You need a solid foundation before scaling — this package gives you exactly that without overextending.",
            "Your answers point to a clear, single-service need. Getting this right first creates the platform everything else is built on."
        ],
        Growth: [
            "You're ready to combine services into a single coordinated effort. Two disciplines working together deliver more than twice the result of one.",
            "Your business stage and goals suggest you need more than the basics — but a focused two-service approach keeps it efficient and measurable."
        ],
        Premium: [
            "You have the runway for a full-stack approach. Your answers suggest you're ready for everything to work as one system from day one.",
            "This is the tier where businesses make the biggest leap. Full platform plus marketing means you're not building in stages — you're launching properly."
        ],
        Enterprise: [
            "You're operating at a scale that requires a dedicated team and continuous execution. The Enterprise tier is built for exactly this level of ambition.",
            "Your requirements go beyond a one-time project. Ongoing management with a dedicated team is the right infrastructure for where you're headed."
        ]
    };

    const packageIncludes = {
        Starter: [
            "One core service (web, design, or marketing)",
            "Strategy session & brief alignment",
            "Up to 2 revision rounds",
            "Delivery within 3–4 weeks",
            "Post-delivery support (2 weeks)"
        ],
        Growth: [
            "Two combined services",
            "Full strategy & planning phase",
            "CMS integration included",
            "Up to 3 revision rounds",
            "Delivery within 4–6 weeks",
            "Post-delivery support (4 weeks)"
        ],
        Premium: [
            "Full web platform (custom design + dev)",
            "Advanced SEO foundations",
            "Initial marketing campaign included",
            "Brand identity assets",
            "Unlimited revisions",
            "Delivery within 6–10 weeks",
            "90-day post-delivery support"
        ],
        Enterprise: [
            "Dedicated account team",
            "Full multi-channel marketing",
            "Monthly strategy & reporting",
            "Priority turnaround times",
            "Bespoke scope & deliverables",
            "Ongoing optimisation",
            "Quarterly business reviews"
        ]
    };

    const packagePrices = {
        Starter: "£3,000",
        Growth: "£5,000",
        Premium: "£10,000",
        Enterprise: "£20,000+"
    };

    const handleQ1to3Select = (q: 'q1' | 'q2' | 'q3', label: string) => {
        setAnswers(prev => ({
            ...prev,
            [q]: label,
        }));
    };

    const handleQ4Select = (key: string) => {
        setAnswers(prev => ({ ...prev, q4: key, q4Budget: key }));
    };

    const handleQ5Toggle = (label: string) => {
        setQ5Selections(prev => {
            const next = prev.includes(label) ? prev.filter(i => i !== label) : [...prev, label];

            let rawScore = 0;
            next.forEach(selectedLabel => {
                const opt = q5Options.find(o => o.label === selectedLabel);
                if (opt) rawScore += opt.score;
            });

            setAnswers(a => ({ ...a, q5: Math.min(rawScore, 3) }));
            return next;
        });
    };

    const calculateResult = () => {
        const q1Score = q1Options.find(o => o.label === answers.q1)?.score ?? 0;
        const q2Score = q2Options.find(o => o.label === answers.q2)?.score ?? 0;
        const q3Score = q3Options.find(o => o.label === answers.q3)?.score ?? 0;
        const total = q1Score + q2Score + q3Score + answers.q5;
        const budget = answers.q4Budget;

        let recommendedTier: keyof typeof confidenceMessages = 'Enterprise';

        if (budget === 'under3k') recommendedTier = 'Starter';
        else if (budget === '3to5k') recommendedTier = total >= 13 ? 'Growth' : 'Starter';
        else if (budget === '5to10k') recommendedTier = total >= 13 ? 'Premium' : 'Growth';
        else if (budget === '10to20k') recommendedTier = total >= 17 ? 'Enterprise' : 'Premium';
        else if (budget === 'over20k') recommendedTier = 'Enterprise';
        else {
            // Fallback
            if (total <= 8) recommendedTier = 'Starter';
            else if (total <= 12) recommendedTier = 'Growth';
            else if (total <= 16) recommendedTier = 'Premium';
            else recommendedTier = 'Enterprise';
        }

        const messageIndex = total % 2;

        setResult({
            tier: recommendedTier,
            price: packagePrices[recommendedTier],
            reason: confidenceMessages[recommendedTier][messageIndex],
            includes: packageIncludes[recommendedTier]
        });

        setShowResult(true);
    };

    const nextStep = () => {
        if (currentStep < 5) {
            setCurrentStep(prev => prev + 1);
        } else {
            calculateResult();
        }
    };

    const prevStep = () => {
        if (currentStep > 1) {
            setCurrentStep(prev => prev - 1);
        }
    };

    const restartQuiz = () => {
        setCurrentStep(1);
        setAnswers({
            q1: null, q2: null, q3: null, q4: null, q4Budget: null, q5: 0
        });
        setQ5Selections([]);
        setShowResult(false);
        setResult(null);
    };

    const isNextDisabled = () => {
        if (currentStep === 1) return answers.q1 === null;
        if (currentStep === 2) return answers.q2 === null;
        if (currentStep === 3) return answers.q3 === null;
        if (currentStep === 4) return answers.q4 === null;
        return false; // Step 5 is optional
    };

    return (
        <section className="configurator-section" id="configurator">
            <ScrollReveal>
                <div className="configurator-header">
                    <span className="label">Not Sure Which Tier?</span>
                    <h2 className="section-title">Let us recommend the right package.</h2>
                    <p className="section-sub">
                        Answer five quick questions. We'll map your answers to the tier that fits your goals, budget, and timeline — and tell you exactly why.
                    </p>
                </div>
            </ScrollReveal>

            <div className="configurator-wrapper">
                <ScrollReveal className="reveal-d1">
                    {!showResult ? (
                        <>
                            <div className="quiz-progress-track">
                                {[1, 2, 3, 4, 5].map(num => (
                                    <React.Fragment key={num}>
                                        <div className={`quiz-step-dot ${currentStep === num ? 'active' : currentStep > num ? 'done' : ''}`}>
                                            {num}
                                        </div>
                                        {num < 5 && <div className={`quiz-step-line ${currentStep > num ? 'done' : ''}`} />}
                                    </React.Fragment>
                                ))}
                            </div>

                            <div className="quiz-panel">
                                {/* Step 1 */}
                                <div className={`quiz-step ${currentStep === 1 ? 'active' : ''}`}>
                                    <div className="quiz-question-num">Question 1 of 5</div>
                                    <h3 className="quiz-question">What do you primarily need?</h3>
                                    <p className="quiz-hint">Pick the closest match — you can add more detail later.</p>
                                    <div className="quiz-options">
                                        {q1Options.map((opt, i) => (
                                            <button
                                                key={i}
                                                className={`quiz-option ${answers.q1 === opt.label ? 'selected' : ''}`}
                                                onClick={() => handleQ1to3Select('q1', opt.label)}

                                            >
                                                <div className="quiz-option-indicator"></div>
                                                {opt.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Step 2 */}
                                <div className={`quiz-step ${currentStep === 2 ? 'active' : ''}`}>
                                    <div className="quiz-question-num">Question 2 of 5</div>
                                    <h3 className="quiz-question">What stage is your business at?</h3>
                                    <p className="quiz-hint">This helps us understand the right level of investment.</p>
                                    <div className="quiz-options">
                                        {q2Options.map((opt, i) => (
                                            <button
                                                key={i}
                                                className={`quiz-option ${answers.q2 === opt.label ? 'selected' : ''}`}
                                                onClick={() => handleQ1to3Select('q2', opt.label)}
                                            >
                                                <div className="quiz-option-indicator"></div>
                                                {opt.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Step 3 */}
                                <div className={`quiz-step ${currentStep === 3 ? 'active' : ''}`}>
                                    <div className="quiz-question-num">Question 3 of 5</div>
                                    <h3 className="quiz-question">When do you want to start?</h3>
                                    <p className="quiz-hint">Urgency affects which package makes most sense.</p>
                                    <div className="quiz-options">
                                        {q3Options.map((opt, i) => (
                                            <button
                                                key={i}
                                                className={`quiz-option ${answers.q3 === opt.label ? 'selected' : ''}`}
                                                onClick={() => handleQ1to3Select('q3', opt.label)}

                                            >
                                                <div className="quiz-option-indicator"></div>
                                                {opt.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Step 4 */}
                                <div className={`quiz-step ${currentStep === 4 ? 'active' : ''}`}>
                                    <div className="quiz-question-num">Question 4 of 5</div>
                                    <h3 className="quiz-question">What's your budget range?</h3>
                                    <p className="quiz-hint">This is the strongest signal — we'll always respect it.</p>
                                    <div className="quiz-options">
                                        {q4Options.map((opt, i) => (
                                            <button
                                                key={i}
                                                className={`quiz-option ${answers.q4Budget === opt.key ? 'selected' : ''}`}
                                                onClick={() => handleQ4Select(opt.key)}
                                            >
                                                <div className="quiz-option-indicator"></div>
                                                {opt.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Step 5 */}
                                <div className={`quiz-step ${currentStep === 5 ? 'active' : ''}`}>
                                    <div className="quiz-question-num">Question 5 of 5</div>
                                    <h3 className="quiz-question">Which services do you need?</h3>
                                    <p className="quiz-hint">Select all that apply — your selection influences the recommendation.</p>
                                    <div className="quiz-options-multi">
                                        {q5Options.map((opt, i) => (
                                            <button
                                                key={i}
                                                className={`quiz-option-multi ${q5Selections.includes(opt.label) ? 'selected' : ''}`}
                                                onClick={() => handleQ5Toggle(opt.label)}
                                            >
                                                <div className="quiz-option-checkbox"></div>
                                                {opt.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="quiz-nav">
                                    <button className="quiz-back" onClick={prevStep} disabled={currentStep === 1}>
                                        &larr; Back
                                    </button>
                                    <button className="quiz-next" onClick={nextStep} disabled={isNextDisabled()}>
                                        {currentStep === 5 ? 'See my recommendation \u2192' : 'Next Question \u2192'}
                                    </button>
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="result-panel visible">
                            <div className="result-tag">Your Recommended Package</div>
                            <h2 className="result-name">{result?.tier}</h2>
                            <div className="result-price">{result?.price}</div>

                            <div className="result-reason">
                                {result?.reason}
                            </div>

                            <div className="result-includes-label">What's included</div>
                            <ul className="result-includes">
                                {result?.includes.map((item, idx) => (
                                    <li key={idx}>{item}</li>
                                ))}
                            </ul>

                            <div className="result-actions">
                                <Link to={`/contact?package=${result?.tier}`} className="btn-primary">
                                    Get a Proposal for This Package &rarr;
                                </Link>
                                <button className="result-restart" onClick={restartQuiz}>
                                    Start again
                                </button>
                            </div>
                        </div>
                    )}
                </ScrollReveal>
            </div>
        </section>
    );
}

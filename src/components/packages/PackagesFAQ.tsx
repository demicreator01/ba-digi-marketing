import { useState, useRef } from 'react';
import { ScrollReveal } from '../shared/ScrollReveal';
import './PackagesFAQ.css';

interface FAQItemProps {
    question: string;
    answer: string;
    isOpen: boolean;
    onClick: () => void;
}

function FAQItem({ question, answer, isOpen, onClick }: FAQItemProps) {
    const answerRef = useRef<HTMLDivElement>(null);

    return (
        <div className={`faq-item ${isOpen ? 'open' : ''}`}>
            <button className="faq-question" onClick={onClick}>
                {question}
                <div className="faq-icon">+</div>
            </button>
            <div
                className="faq-answer"
                ref={answerRef}
                style={{
                    maxHeight: isOpen ? `${answerRef.current?.scrollHeight || 300}px` : '0px',
                    paddingBottom: isOpen ? '24px' : '0px'
                }}
            >
                <p>{answer}</p>
            </div>
        </div>
    );
}

export function PackagesFAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const faqs = [
        {
            question: "Can I customise what's in a package?",
            answer: "Yes — every package is a starting point, not a rigid box. If you need something slightly different to what's listed, we scope it out during the proposal stage and adjust accordingly. The price reflects the adjusted scope."
        },
        {
            question: "What if my project goes beyond the package scope?",
            answer: "We agree scope upfront so this rarely happens. If additional requirements emerge mid-project, we discuss them openly — nothing gets added to your bill without your explicit approval first."
        },
        {
            question: "How long does a typical project take?",
            answer: "Starter packages typically deliver in 3–4 weeks. Growth in 4–6 weeks. Premium in 6–10 weeks. Enterprise timelines are agreed during scoping. Timelines start from strategy sign-off, not from the day you enquire."
        },
        {
            question: "What are your payment terms?",
            answer: "We work on a 50% deposit to begin, 50% on delivery model for project work. Enterprise retainers are invoiced monthly in advance. We accept bank transfer and card payments. Payment links are issued on proposal acceptance."
        },
        {
            question: "Can I add services after a project is delivered?",
            answer: "Absolutely. Many clients start with a Starter or Growth package and expand as they see results. Returning clients get priority scheduling and a 10% loyalty discount on the next project."
        },
        {
            question: "Do you work with businesses outside the UK?",
            answer: "Yes — we work with clients globally. Pricing is in GBP but we can discuss alternative currencies. All communication and delivery happens remotely, so location is never a barrier."
        }
    ];

    const toggleFaq = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="faq-section" id="packages-faq">
            <ScrollReveal>
                <div className="section-header">
                    <span className="label">Common Questions</span>
                    <h2 className="section-title">Everything you need to know.</h2>
                </div>
            </ScrollReveal>

            <ScrollReveal className="reveal-d1">
                <div className="faq-list">
                    {faqs.map((faq, index) => (
                        <FAQItem
                            key={index}
                            question={faq.question}
                            answer={faq.answer}
                            isOpen={openIndex === index}
                            onClick={() => toggleFaq(index)}
                        />
                    ))}
                </div>
            </ScrollReveal>
        </section>
    );
}

import type { FormEvent } from 'react';
import { useState, useEffect } from 'react';
import { ScrollReveal } from '../shared/ScrollReveal';
import './ContactForm.css';

// ── FORMSPREE ENDPOINT
// To switch accounts: replace this URL with the new Formspree endpoint
// Everything else works automatically
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mjgakazd';

interface ContactFormProps {
    packageParam: string | null;
}

export function ContactForm({ packageParam }: ContactFormProps) {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        service: '',
        package: packageParam || '',
        budget: '',
        message: ''
    });

    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState('');

    useEffect(() => {
        if (packageParam) {
            setFormData(prev => ({ ...prev, package: packageParam }));
        }
    }, [packageParam]);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();

        // Validation
        if (!formData.name || !formData.email || !formData.service || !formData.message) {
            setStatus('error');
            setErrorMessage('Please fill in all required fields before sending.');
            return;
        }

        setStatus('loading');
        setErrorMessage('');

        try {
            const data = new FormData();
            Object.entries(formData).forEach(([key, value]) => data.append(key, value));

            const response = await fetch(FORMSPREE_ENDPOINT, {
                method: 'POST',
                body: data,
                headers: { 'Accept': 'application/json' }
            });

            if (response.ok) {
                setStatus('success');
            } else {
                throw new Error('Failed');
            }
        } catch (error) {
            setStatus('error');
            setErrorMessage('Something went wrong. Please try again or reach us directly on WhatsApp or email. ' + error);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    // Render success state
    if (status === 'success') {
        return (
            <ScrollReveal className="reveal-d1">
                <div className="form-success">
                    <div className="success-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                        </svg>
                    </div>
                    <h3 className="success-title">Message sent.</h3>
                    <p className="success-sub">
                        We've received your enquiry and will respond within 24 hours with a clear next step. Check your inbox.
                    </p>
                    <div className="success-note">
                        Or message us directly on WhatsApp for a faster response
                    </div>
                </div>
            </ScrollReveal>
        );
    }

    // Render form
    return (
        <ScrollReveal className="reveal-d1">
            <div className="contact-form-container">
                {packageParam && (
                    <div className="package-context">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                        </svg>
                        <div>
                            <span className="context-label">Enquiring about:</span>
                            <span className="context-value">{packageParam} Package</span>
                        </div>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="contact-form">
                    <div className="form-row two-cols">
                        <div className="form-group">
                            <label>Name *</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="John Smith"
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Email *</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="john@company.com"
                                required
                            />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Company</label>
                            <input
                                type="text"
                                name="company"
                                value={formData.company}
                                onChange={handleChange}
                                placeholder="Your company (optional)"
                            />
                        </div>
                    </div>

                    <div className="form-row two-cols">
                        <div className="form-group">
                            <label>Service *</label>
                            <select
                                name="service"
                                value={formData.service}
                                onChange={handleChange}
                                required
                            >
                                <option value="" disabled>Select a service</option>
                                <option value="Website Development">Website Development</option>
                                <option value="Digital Marketing">Digital Marketing</option>
                                <option value="Online Advertising">Online Advertising</option>
                                <option value="Traffic Generation">Traffic Generation</option>
                                <option value="Marketing Campaign">Marketing Campaign</option>
                                <option value="Graphic Design">Graphic Design</option>
                                <option value="Presentation Design">Presentation Design</option>
                                <option value="Full Package (multiple services)">Full Package (multiple services)</option>
                                <option value="Not sure — need guidance">Not sure — need guidance</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Package</label>
                            <select
                                name="package"
                                value={formData.package}
                                onChange={handleChange}
                            >
                                <option value="" disabled>Select a package</option>
                                <option value="Starter">Starter — from £3,000</option>
                                <option value="Growth">Growth — from £5,000</option>
                                <option value="Premium">Premium — from £10,000</option>
                                <option value="Enterprise">Enterprise — from £20,000</option>
                                <option value="Not sure yet">Not sure yet</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Budget</label>
                            <select
                                name="budget"
                                value={formData.budget}
                                onChange={handleChange}
                            >
                                <option value="" disabled>Select your budget</option>
                                <option value="Under £3,000">Under £3,000</option>
                                <option value="£3,000 – £5,000">£3,000 – £5,000</option>
                                <option value="£5,000 – £10,000">£5,000 – £10,000</option>
                                <option value="£10,000 – £20,000">£10,000 – £20,000</option>
                                <option value="£20,000+">£20,000+</option>
                                <option value="To be discussed">To be discussed</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Message *</label>
                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="What are you working on? What's the goal? Any specific requirements or timeline?"
                                required
                            ></textarea>
                        </div>
                    </div>

                    {status === 'error' && (
                        <div className="form-error">
                            {errorMessage}
                        </div>
                    )}

                    <div className="form-actions">
                        <button
                            type="submit"
                            className="submit-btn"
                            disabled={status === 'loading'}
                        >
                            {status === 'loading' ? 'Sending...' : 'Send Message \u2192'}
                        </button>
                        <div className="form-disclaimer">
                            No commitment. We'll respond within 24 hours with a clear next step.
                        </div>
                    </div>
                </form>
            </div>
        </ScrollReveal>
    );
}

import type { FormEvent } from 'react';
import { useState, useEffect } from 'react';
import { ScrollReveal } from '../shared/ScrollReveal';
import './ContactForm.css';

// ── FORMSPREE ENDPOINT
// To switch accounts: replace this URL with the new Formspree endpoint
// Everything else works automatically
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mjgakazd';

// All services that can be selected — mirrors Q5 of the Configurator
const SERVICE_OPTIONS = [
    'Website development',
    'Digital marketing',
    'Online advertising',
    'Traffic generation',
    'Marketing campaigns',
    'Graphic design',
    'Presentation design',
];

// Map the Configurator budget key → human-readable label used in the form select
const BUDGET_KEY_MAP: Record<string, string> = {
    'under3k': 'Under £3,000',
    '3to5k': '£3,000 – £5,000',
    '5to10k': '£5,000 – £10,000',
    '10to20k': '£10,000 – £20,000',
    'over20k': '£20,000+',
};

interface ContactFormProps {
    packageParam: string | null;
    budgetParam: string | null;   // budget key from configurator (e.g. "3to5k") OR null
    servicesParam: string | null; // comma-separated service labels OR null
}

export function ContactForm({ packageParam, budgetParam, servicesParam }: ContactFormProps) {
    // Services is stored as a string[] internally; joined to comma-string on submit
    const [selectedServices, setSelectedServices] = useState<string[]>([]);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        package: packageParam || '',
        budget: '',
        message: ''
    });

    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState('');

    // Pre-fill all three URL-param fields on mount / when params change
    useEffect(() => {
        const updates: Partial<typeof formData> = {};

        if (packageParam) updates.package = packageParam;

        if (budgetParam) {
            // Try to map the key to a human label; fall back to raw value
            updates.budget = BUDGET_KEY_MAP[budgetParam] ?? budgetParam;
        }

        if (Object.keys(updates).length > 0) {
            setFormData(prev => ({ ...prev, ...updates }));
        }

        if (servicesParam) {
            // Split the comma-separated list and keep only known options (defensive)
            const incoming = servicesParam.split(',').map(s => s.trim());
            const valid = incoming.filter(s =>
                SERVICE_OPTIONS.some(o => o.toLowerCase() === s.toLowerCase())
            );
            // Use the canonical casing from SERVICE_OPTIONS
            const canonicalised = valid.map(s =>
                SERVICE_OPTIONS.find(o => o.toLowerCase() === s.toLowerCase()) ?? s
            );
            setSelectedServices(canonicalised);
        }
    }, [packageParam, budgetParam, servicesParam]);

    const toggleService = (service: string) => {
        setSelectedServices(prev =>
            prev.includes(service)
                ? prev.filter(s => s !== service)
                : [...prev, service]
        );
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();

        // Validation — at least one service must be selected
        if (!formData.name || !formData.email || selectedServices.length === 0 || !formData.message) {
            setStatus('error');
            setErrorMessage('Please fill in all required fields and select at least one service.');
            return;
        }

        setStatus('loading');
        setErrorMessage('');

        try {
            const data = new FormData();

            // Scalar fields
            Object.entries(formData).forEach(([key, value]) => data.append(key, value));

            // Services as comma-separated string for Formspree
            data.append('services', selectedServices.join(', '));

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

    // ── hasContext: any URL pre-fill was provided
    const hasContext = !!(packageParam || budgetParam || servicesParam);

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
                {/* Context banner — shows when any URL param was provided */}
                {hasContext && (
                    <div className="package-context">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                        </svg>
                        <div className="context-details">
                            {packageParam && (
                                <div>
                                    <span className="context-label">Package: </span>
                                    <span className="context-value">{packageParam}</span>
                                </div>
                            )}
                            {budgetParam && (
                                <div>
                                    <span className="context-label">Budget: </span>
                                    <span className="context-value">{BUDGET_KEY_MAP[budgetParam] ?? budgetParam}</span>
                                </div>
                            )}
                            {selectedServices.length > 0 && (
                                <div>
                                    <span className="context-label">Services: </span>
                                    <span className="context-value">{selectedServices.join(', ')}</span>
                                </div>
                            )}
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

                    {/* ── Services multi-select ── */}
                    <div className="form-row">
                        <div className="form-group">
                            <label>Services needed *</label>
                            <div className="services-multiselect">
                                {SERVICE_OPTIONS.map(service => (
                                    <button
                                        key={service}
                                        type="button"
                                        className={`service-chip ${selectedServices.includes(service) ? 'selected' : ''}`}
                                        onClick={() => toggleService(service)}
                                    >
                                        <span className="chip-check"></span>
                                        {service}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="form-row two-cols">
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
                            {status === 'loading' ? 'Sending...' : 'Send Message →'}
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

import { useSearchParams } from 'react-router-dom';
import './ContactMain.css';
import { ContactForm } from './ContactForm';
import { ContactLeft } from './ContactLeft';

export function ContactMain() {
    const [searchParams] = useSearchParams();
    const packageParam = searchParams.get('package');
    const budgetParam = searchParams.get('budget');
    // services arrives as a comma-separated string e.g. "Website development,Digital marketing"
    const servicesParam = searchParams.get('services');

    return (
        <section className="contact-section" id="contact-main">
            <div className="contact-grid">
                <ContactLeft />
                <ContactForm
                    packageParam={packageParam}
                    budgetParam={budgetParam}
                    servicesParam={servicesParam}
                />
            </div>
        </section>
    );
}

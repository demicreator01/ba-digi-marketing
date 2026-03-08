import { useSearchParams } from 'react-router-dom';
import './ContactMain.css';
import { ContactForm } from './ContactForm';
import { ContactLeft } from './ContactLeft';

export function ContactMain() {
    const [searchParams] = useSearchParams();
    const packageParam = searchParams.get('package');

    return (
        <section className="contact-section" id="contact-main">
            <div className="contact-grid">
                <ContactLeft />
                <ContactForm packageParam={packageParam} />
            </div>
        </section>
    );
}


import { SectionDivider } from '../components/shared/SectionDivider';
import { ServicesHero } from '../components/services/ServicesHero';
import { DesignSection } from '../components/services/DesignSection';
import { BuildSection } from '../components/services/BuildSection';
import { ScaleSection } from '../components/services/ScaleSection';
import { ProcessSection } from '../components/services/ProcessSection';
import { ServicesCTA } from '../components/services/ServicesCTA';

export function ServicesPage() {
    return (
        <>
            <ServicesHero />
            <DesignSection />
            <SectionDivider />
            <BuildSection />
            <SectionDivider />
            <ScaleSection />
            <SectionDivider />
            <ProcessSection />
            <ServicesCTA />
        </>
    );
}

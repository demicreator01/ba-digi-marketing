
import { SectionDivider } from '../components/shared/SectionDivider';
import { PackagesHero } from '../components/packages/PackagesHero';
import { TierCards } from '../components/packages/TierCards';
import { Configurator } from '../components/packages/Configurator';
import { AlwaysIncluded } from '../components/packages/AlwaysIncluded';
import { PackagesFAQ } from '../components/packages/PackagesFAQ';
import { PackagesCTA } from '../components/packages/PackagesCTA';

export function PackagesPage() {
    return (
        <>
            <PackagesHero />
            <TierCards />
            <SectionDivider />
            <Configurator />
            <SectionDivider />
            <AlwaysIncluded />
            <SectionDivider />
            <PackagesFAQ />
            <PackagesCTA />
        </>
    );
}

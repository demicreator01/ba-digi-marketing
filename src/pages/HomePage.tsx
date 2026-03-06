import { Hero } from '../components/home/Hero';
import { Pillars } from '../components/home/Pillars';
import { ProofOfCraft } from '../components/home/ProofOfCraft';
import { WhyBaDigi } from '../components/home/WhyBaDigi';
import { PackagesPreview } from '../components/home/PackagesPreview';
import { FinalCTA } from '../components/home/FinalCTA';

export function HomePage() {
    return (
        <>
            <Hero />
            <Pillars />
            <ProofOfCraft />
            <WhyBaDigi />
            <PackagesPreview />
            <FinalCTA />
        </>
    );
}

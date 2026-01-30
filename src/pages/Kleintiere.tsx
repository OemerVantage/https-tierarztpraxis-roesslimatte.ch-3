import PageHeader from '../components/PageHeader';
import ContentBlock from '../components/ContentBlock';
import FeatureCard from '../components/FeatureCard';
import {
    Syringe, Stethoscope, Microscope, Scissors,
    Pill, Trees, Cat, Dog, Rabbit
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Kleintiere = () => {
    return (
        <div className="bg-cream min-h-screen">
            {/* 1) HERO */}
            <PageHeader
                title="Kleintierpraxis"
                subtitle="Moderne Tiermedizin für Hunde, Katzen & Heimtiere in Aarberg"
                image="/images/asset_5.jpg"
            />

            {/* 2) UNSERE PATIENTEN (Tierarten) */}
            <section className="py-16 bg-white">
                <div className="w-full px-6 lg:px-10 max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-navy text-3xl font-heading font-bold mb-4 tracking-tight">Unsere Patienten</h2>
                        <p className="text-foreground/80 font-sans">
                            Wir behandeln Ihre Lieblinge mit viel Herz und Verstand.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
                        {['Hunde', 'Katzen', 'Kaninchen', 'Nager', 'Vögel', 'Senioren', 'Welpen', 'Exoten'].map((pet, i) => (
                            <div key={i} className="bg-cream rounded-lg p-6 flex flex-col items-center justify-center gap-3 border border-navy/5 hover:border-gold/30 transition-colors">
                                {/* Ideally we would use specific icons per pet if available. Using generic for now or cycling. */}
                                <div className="text-gold">
                                    {i % 3 === 0 ? <Dog /> : i % 3 === 1 ? <Cat /> : <Rabbit />}
                                </div>
                                <span className="text-navy font-heading font-bold">{pet}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 3) RUNDUM VERSORGT (Approach/Values) */}
            <ContentBlock
                title="Rundum versorgt"
                content={`In unserer Kleintierpraxis steht das Wohlbefinden Ihres Tieres an erster Stelle. Wir nehmen uns Zeit für eine gründliche Untersuchung und besprechen jeden Behandlungsschritt transparent mit Ihnen.
                
                Unser Ansatz ist stressarm – wir gestalten die Untersuchung so angenehm wie möglich, damit Ihr Tier gerne wiederkommt.`}
                image="/images/asset_1.jpg"
                imageAlt="Tierarzt untersucht Hund"
                imagePosition="left"
                background="cream"
            >
                <div className="flex flex-wrap gap-3">
                    {['Stressarm', 'Modern', 'Transparent', 'Persönlich'].map((chip) => (
                        <span key={chip} className="px-4 py-2 bg-navy/5 text-navy text-sm font-medium rounded-full border border-navy/10">
                            {chip}
                        </span>
                    ))}
                </div>
            </ContentBlock>

            {/* 4) MEDIZINISCHE KOMPETENZ (Service Grid) */}
            <section className="py-16 lg:py-24 bg-navy">
                <div className="w-full px-6 lg:px-10 max-w-7xl mx-auto">
                    <h2 className="text-gold text-3xl font-heading font-bold mb-12 text-center tracking-tight">
                        Medizinische Kompetenz
                    </h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <FeatureCard
                            icon={Syringe}
                            title="Vorsorge"
                            subtitle="Impfungen & Checks"
                            description="Individuelle Impfberatung, Gesundheitschecks und Altersvorsorge für ein langes Leben."
                        />
                        <FeatureCard
                            icon={Microscope}
                            title="Diagnostik"
                            subtitle="Labor & Bildgebung"
                            description="Hauseigenes Labor, digitales Röntgen und Ultraschall für schnelle Diagnosen."
                        />
                        <FeatureCard
                            icon={Scissors}
                            title="Chirurgie"
                            subtitle="Weichteil & Kastration"
                            description="Moderne Narkoseüberwachung und schonende Operationsmethoden."
                        />
                        <FeatureCard
                            icon={Stethoscope}
                            title="Innere Medizin"
                            subtitle="Erkrankungen"
                            description="Diagnostik und Therapie von Organerkrankungen, Diabetes und mehr."
                        />
                        <FeatureCard
                            icon={Pill}
                            title="Zahnmedizin"
                            subtitle="Dentalhygiene"
                            description="Professionelle Zahnreinigung und Zahnsanierungen."
                        />
                        <FeatureCard
                            icon={Trees}
                            title="Reise & Parasiten"
                            subtitle="Beratung"
                            description="Prophylaxe gegen Zecken, Flöhe und Würmer sowie Reiseberatung."
                        />
                    </div>
                </div>
            </section>

            {/* 5) EIN ENTSPANNTER BESUCH (Process) */}
            <section className="py-16 bg-cream">
                <div className="w-full px-6 lg:px-10 max-w-5xl mx-auto">
                    <h2 className="text-navy text-3xl font-heading font-bold mb-12 text-center tracking-tight">Ein entspannter Besuch</h2>
                    <div className="grid md:grid-cols-5 gap-4 relative">
                        {/* Connecting Line (Desktop) */}
                        <div className="hidden md:block absolute top-[2rem] left-[10%] right-[10%] h-[2px] bg-gold/50" />

                        {[
                            { step: '1', title: 'Termin', desc: 'Online oder Telefon' },
                            { step: '2', title: 'Ankommen', desc: 'Stressfreies Warten' },
                            { step: '3', title: 'Untersuchung', desc: 'Gründlich & Sanft' },
                            { step: '4', title: 'Behandlung', desc: 'Kompetent' },
                            { step: '5', title: 'Nachsorge', desc: 'Wir bleiben dran' }
                        ].map((item) => (
                            <div key={item.step} className="relative flex flex-col items-center text-center z-10">
                                <div className="w-16 h-16 bg-white rounded-full border-2 border-gold flex items-center justify-center mb-4 shadow-sm">
                                    <span className="text-navy font-bold text-xl">{item.step}</span>
                                </div>
                                <h3 className="text-navy font-heading font-bold mb-1">{item.title}</h3>
                                <p className="text-xs text-foreground/70">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 6) TEAM LINK */}
            <section className="py-16 bg-white text-center">
                <div className="px-6">
                    <h2 className="text-navy text-2xl font-heading font-bold mb-6">Ihr Team für Kleintiere</h2>
                    <p className="text-foreground/80 font-sans max-w-2xl mx-auto mb-8">
                        Lernen Sie unsere spezialisierten Tierärzte und TPA's kennen.
                    </p>
                    <Link to="/ueber-uns" className="inline-block border border-navy text-navy hover:bg-navy hover:text-white px-8 py-3 rounded-full transition-colors font-medium">
                        Zum Team
                    </Link>
                </div>
            </section>

            {/* 7) NOTFALL HINWEIS */}
            <section className="bg-navy py-12">
                <div className="w-full px-6 lg:px-10 max-w-4xl mx-auto text-center">
                    <h2 className="text-gold text-2xl font-heading font-bold mb-4">Notfall ausserhalb der Öffnungszeiten?</h2>
                    <p className="text-white/80 mb-8">
                        Für unsere Kunden bieten wir einen 24h Notfalldienst an.
                    </p>
                    <Link to="/notfall" className="inline-block bg-transparent border border-gold text-gold hover:bg-gold hover:text-navy px-8 py-3 rounded-full transition-colors font-medium">
                        Zum Notfalldienst
                    </Link>
                </div>
            </section>

            {/* 8) FINAL CTA */}
            <section className="py-20 bg-gold text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-black/5" /> {/* Texture/Contrast */}
                <div className="relative z-10 px-6">
                    <h2 className="text-navy text-3xl lg:text-4xl font-heading font-extrabold mb-6 tracking-tight">
                        Wir sind für Ihr Tier da.
                    </h2>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a href="tel:0323910000" className="bg-navy text-white px-8 py-4 rounded-full font-semibold hover:bg-navy-light transition-colors shadow-lg">
                            032 391 00 00
                        </a>
                        <a href="#" className="bg-white text-navy px-8 py-4 rounded-full font-semibold hover:bg-gray-50 transition-colors shadow-lg">
                            Termin anfragen
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Kleintiere;

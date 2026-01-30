import PageHeader from '../components/PageHeader';
import ContentBlock from '../components/ContentBlock';
import FeatureCard from '../components/FeatureCard';
import {
    Tractor, Syringe, ClipboardList, Thermometer,
    Stethoscope, HeartPulse, Activity,
    TrendingUp, Truck
} from 'lucide-react';
import { Link } from 'react-router-dom';

const NutztierePferde = () => {
    return (
        <div className="bg-cream min-h-screen">
            {/* 1) HERO */}
            <PageHeader
                title="Nutztiere & Pferde"
                subtitle="Kompetenz für Landwirtschaft und Pferdehalter"
                image="/images/asset_2.jpg"
            />

            {/* 2) PARTNER DER LANDWIRTSCHAFT (Positioning) */}
            <ContentBlock
                title="Partner der Landwirtschaft"
                content={`Wir verstehen uns als moderner Dienstleister für landwirtschaftliche Betriebe und Pferdehalter. Unsere Bestandesbetreuung zielt darauf ab, die Gesundheit Ihrer Tiere langfristig zu sichern und Produktionsausfälle zu minimieren.
                
                Mit unserer mobilen Praxis kommen wir direkt zu Ihnen in den Stall – rund um die Uhr, 365 Tage im Jahr.`}
                image="/images/asset_3.jpg"
                imageAlt="Tierarzt im Stall"
                imagePosition="right"
                background="white"
            >
                <div className="grid grid-cols-2 gap-4 mt-8">
                    {['Bestandesbetreuung', 'Vor-Ort-Service', 'Langjährige Erfahrung', 'Verlässlichkeit'].map((item) => (
                        <div key={item} className="flex items-center gap-2 text-navy font-medium">
                            <div className="w-2 h-2 rounded-full bg-gold" />
                            {item}
                        </div>
                    ))}
                </div>
            </ContentBlock>

            {/* 3) UNSERE PATIENTEN (Tierarten) */}
            <section className="py-16 bg-cream">
                <div className="w-full px-6 lg:px-10 max-w-7xl mx-auto">
                    <h2 className="text-navy text-3xl font-heading font-bold mb-12 text-center tracking-tight">Unsere Patienten</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {[
                            { name: 'Rinder & Kälber', icon: Tractor },
                            { name: 'Pferde', icon: TrendingUp },
                            { name: 'Schweine', icon: ClipboardList },
                            { name: 'Kleine Wiederkäuer', icon: Activity }
                        ].map((pet, i) => (
                            <div key={i} className="bg-white rounded-lg p-8 flex flex-col items-center justify-center gap-4 border border-navy/5 shadow-sm hover:shadow-md transition-all">
                                <div className="text-gold">
                                    <pet.icon size={32} />
                                </div>
                                <span className="text-navy font-heading font-bold text-lg text-center">{pet.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4) LEISTUNGEN (Competence Grid) */}
            <section className="py-16 lg:py-24 bg-navy">
                <div className="w-full px-6 lg:px-10 max-w-7xl mx-auto">
                    <h2 className="text-gold text-3xl font-heading font-bold mb-12 text-center tracking-tight">
                        Leistungen für den Stall
                    </h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <FeatureCard
                            icon={Stethoscope}
                            title="Allgemeine Praxis"
                            subtitle="Behandlung"
                            description="Untersuchung und Therapie von Einzeltieren bei Krankheit oder Verletzung."
                        />
                        <FeatureCard
                            icon={Syringe}
                            title="Chirurgie & Notfall"
                            subtitle="Operationen"
                            description="Wundversorgungen, Kaiserschnitte, Labmagen-OPs und Notfallversorgung."
                        />
                        <FeatureCard
                            icon={HeartPulse}
                            title="Reproduktion"
                            subtitle="Fruchtbarkeit"
                            description="Gynäkologie, Trächtigkeitsuntersuchung (Ultraschall), Geburtshilfe."
                        />
                        <FeatureCard
                            icon={Thermometer}
                            title="Diagnostik"
                            subtitle="Modern & Mobil"
                            description="Mobiles Ultraschallgerät, Kotuntersuchungen, Milchproben, Blutanalysen."
                        />
                        <FeatureCard
                            icon={ClipboardList}
                            title="Bestandesbetreuung"
                            subtitle="Integrierte Überwachung"
                            description="ITB-Besuche, Beratung zur Eutergesundheit, Fütterung und Haltung."
                        />
                        <FeatureCard
                            icon={Truck}
                            title="Prävention"
                            subtitle="Gesund bleiben"
                            description="Impfprogramme, Entwurmungsstrategien und Prophylaxe-Beratung."
                        />
                    </div>
                </div>
            </section>

            {/* 5) VOR-ORT & ZUSAMMENARBEIT (Process) */}
            <section className="py-16 bg-white">
                <div className="w-full px-6 lg:px-10 max-w-5xl mx-auto">
                    <h2 className="text-navy text-3xl font-heading font-bold mb-12 text-center tracking-tight">Vor-Ort & Zusammenarbeit</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { title: '1. Anmeldung', desc: 'Telefonische Anmeldung bis 08:00 Uhr für Besuch am gleichen Tag.' },
                            { title: '2. Besuch', desc: 'Wir kommen mit unserem gut ausgerüsteten Praxiswagen zu Ihnen.' },
                            { title: '3. Folgeplan', desc: 'Wir besprechen das weitere Vorgehen und die Nachbehandlung.' },
                        ].map((step, i) => (
                            <div key={i} className="flex flex-col gap-3 p-6 bg-cream rounded-lg border-l-4 border-gold">
                                <h3 className="text-navy font-heading font-bold text-xl">{step.title}</h3>
                                <p className="text-foreground/80 font-sans leading-relaxed">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                    <p className="text-center text-navy/60 text-sm mt-12 bg-cream/50 inline-block px-6 py-3 rounded-full mx-auto block w-fit">
                        Wir sind primär im Seeland tätig (Region Aarberg, Lyss, Bargen, Seedorf).
                    </p>
                </div>
            </section>

            {/* 6) TEAM LINK */}
            <section className="py-16 bg-cream text-center">
                <div className="px-6">
                    <h2 className="text-navy text-2xl font-heading font-bold mb-6">Ihr Team für den Stall</h2>
                    <p className="text-foreground/80 font-sans max-w-2xl mx-auto mb-8">
                        Unsere Gross-Tierärzte sind spezialisiert und erfahren.
                    </p>
                    <Link to="/ueber-uns" className="inline-block border border-navy text-navy hover:bg-navy hover:text-white px-8 py-3 rounded-full transition-colors font-medium">
                        Zum Fachteam
                    </Link>
                </div>
            </section>

            {/* 7) NOTFALL HINWEIS */}
            <section className="bg-navy py-12 border-t border-white/5">
                <div className="w-full px-6 lg:px-10 max-w-4xl mx-auto text-center">
                    <h2 className="text-gold text-2xl font-heading font-bold mb-4">Notfall im Stall?</h2>
                    <p className="text-white/80 mb-8 max-w-2xl mx-auto">
                        Für unsere Bestandeskunden sind wir rund um die Uhr erreichbar.
                        Bitte haben Sie die Ohrmarkennummer und Symptome bereit.
                    </p>
                    <Link to="/notfall" className="inline-block bg-gold text-navy hover:bg-white hover:text-navy px-8 py-3 rounded-full transition-colors font-bold shadow-lg">
                        Zur Notfallnummer
                    </Link>
                </div>
            </section>

            {/* 8) FINAL CTA */}
            <section className="py-20 bg-white text-center">
                <div className="px-6">
                    <h2 className="text-navy text-3xl lg:text-4xl font-heading font-bold mb-6 tracking-tight">
                        Kontakt für Betriebsbetreuung
                    </h2>
                    <p className="text-foreground/60 mb-8 font-sans">
                        Gerne besprechen wir eine Zusammenarbeit.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a href="tel:0323910000" className="bg-navy text-white px-8 py-4 rounded-full font-semibold hover:bg-navy-light transition-colors shadow-lg">
                            Anrufen
                        </a>
                        <Link to="/kontakt" className="bg-cream text-navy px-8 py-4 rounded-full font-semibold hover:bg-gold hover:text-navy transition-colors shadow-sm">
                            Zum Kontaktformular
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default NutztierePferde;

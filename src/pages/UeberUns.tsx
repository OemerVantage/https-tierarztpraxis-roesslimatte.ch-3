import PageHeader from '../components/PageHeader';
import ContentBlock from '../components/ContentBlock';
import { Award, User, Target, Heart, ShieldCheck, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const UeberUns = () => {
    const teamMembers = [
        { name: 'Dr. med. vet. Anna Müller', role: 'Leitende Tierärztin Kleintiere', img: '/images/asset_5.jpg' },
        { name: 'Med. vet. Thomas Meier', role: 'Fachtierarzt für Nutztiere', img: '/images/asset_2.jpg' },
        { name: 'Dr. med. vet. Julia Schmid', role: 'Tierärztin', img: '/images/asset_1.jpg' },
        { name: 'Sarah Weber', role: 'Leitende TPA', img: '/images/asset_3.jpg' },
        { name: 'Lisa Hofer', role: 'TPA / Administration', img: '/images/asset_4.jpg' },
        { name: 'Nina Keller', role: 'Lernende TPA', img: '/images/asset_5.jpg' },
    ];

    return (
        <div className="bg-cream min-h-screen">
            {/* 1) HERO */}
            <PageHeader
                title="Über uns"
                subtitle="Tiermedizin mit Verantwortung und Herz"
                image="/images/asset_5.jpg"
            />

            {/* 2) UNSERE PHILOSOPHIE (Values) */}
            <section className="py-20 bg-white">
                <div className="w-full px-6 lg:px-10 max-w-7xl mx-auto">
                    <h2 className="text-navy text-3xl font-heading font-bold mb-12 text-center tracking-tight">Unsere Werte</h2>
                    <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4">
                        {[
                            { name: 'Kompetenz', icon: Award, desc: 'Fundeirtes Fachwissen & stetige Weiterbildung.' },
                            { name: 'Respekt', icon: Heart, desc: 'Achtsamer Umgang mit Tier & Mensch.' },
                            { name: 'Verantwortung', icon: ShieldCheck, desc: 'Verlässlichkeit in jeder Situation.' },
                            { name: 'Transparenz', icon: User, desc: 'Offene Kommunikation auf Augenhöhe.' },
                            { name: 'Betreuung', icon: Target, desc: 'Individuelle Lösungen für ihr Tier.' },
                        ].map((val, i) => (
                            <div key={i} className="flex flex-col items-center text-center gap-4 p-8 rounded-xl border border-navy/5 bg-cream/30 hover:bg-white hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                                <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center shadow-sm text-gold border border-gold/20 mb-2">
                                    <val.icon className="w-7 h-7" />
                                </div>
                                <div>
                                    <h3 className="text-navy font-heading font-bold text-lg mb-2">{val.name}</h3>
                                    <p className="text-foreground/70 text-xs leading-relaxed font-sans">{val.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 3) UNSER TEAM (Full Team) */}
            <section className="py-16 lg:py-24 bg-cream">
                <div className="w-full px-6 lg:px-10 max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-navy text-3xl lg:text-4xl font-heading font-bold mb-4 tracking-tight">Unser Team</h2>
                        <p className="text-foreground/80 font-sans max-w-2xl mx-auto">
                            Wir sind ein eingespieltes Team aus erfahrenen Tierärzten und engagierten Fachexperten.
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {teamMembers.map((member, i) => (
                            <div key={i} className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all">
                                <div className="aspect-[4/5] bg-navy/5 flex items-center justify-center group-hover:bg-navy/10 transition-colors">
                                    <User className="w-24 h-24 text-navy/10" />
                                </div>
                                <div className="p-6">
                                    <h3 className="text-navy text-lg font-heading font-bold mb-1">{member.name}</h3>
                                    <p className="text-gold text-sm font-medium uppercase tracking-wide">{member.role}</p>
                                    <div className="w-8 h-0.5 bg-navy/10 mt-4 group-hover:bg-gold transition-colors" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4) UNSERE PRAXIS IN AARBERG (Practice) */}
            <ContentBlock
                title="Die Praxis in Aarberg"
                content={`Seit über 25 Jahren sind wir fester Bestandteil von Aarberg. Unsere Praxisräume wurden stetig modernisiert, um Ihnen und Ihrem Tier den besten Komfort zu bieten. 
                
                Wir verfügen über moderne Operationsräume, ein hauseigenes Labor und grosszügige Boxen für die stationäre Betreuung.`}
                image="/images/asset_5.jpg"
                imageAlt="Praxisgebäude"
                imagePosition="left"
                background="white"
            >
                <div className="grid grid-cols-2 gap-4 mt-8">
                    {['Modernes Labor', 'Digitales Röntgen', 'OP-Trakt', 'Stationäre Boxen'].map((item) => (
                        <div key={item} className="flex items-center gap-2 text-navy text-sm">
                            <MapPin size={16} className="text-gold" />
                            {item}
                        </div>
                    ))}
                </div>
            </ContentBlock>

            {/* 5) WARUM RÖSSLIMATE? (Differentiators) */}
            <section className="py-16 bg-navy text-white">
                <div className="w-full px-6 lg:px-10 max-w-7xl mx-auto">
                    <h2 className="text-gold text-3xl font-heading font-bold mb-12 text-center tracking-tight">Warum Rösslimate?</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { title: 'Kompetenz', desc: 'Spezialisten für Klein- und Grosstiere unter einem Dach.' },
                            { title: 'Persönlich', desc: 'Wir kennen unsere Patienten und ihre Geschichte.' },
                            { title: 'Modern', desc: 'Zeitgemässe Diagnostik und Behandlungsmethoden.' },
                            { title: 'Verankert', desc: 'Seit Jahrzehnten Ihr Partner in der Region Seeland.' },
                        ].map((item, i) => (
                            <div key={i} className="bg-white/5 p-6 rounded-lg border border-white/10 hover:border-gold/50 transition-colors">
                                <h3 className="text-gold font-heading font-bold text-lg mb-3">{item.title}</h3>
                                <p className="text-white/70 text-sm leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 6) UNSERE GESCHICHTE (Timeline) */}
            <section className="py-16 bg-white">
                <div className="w-full px-6 lg:px-10 max-w-4xl mx-auto">
                    <h2 className="text-navy text-3xl font-heading font-bold mb-12 text-center tracking-tight">Unsere Geschichte</h2>
                    <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gold/30 before:to-transparent">
                        {[
                            { year: '1998', title: 'Gründung', desc: 'Eröffnung der Tierarztpraxis Rösslimatte durch Dr. Müller.' },
                            { year: '2005', title: 'Erweiterung Grosstiere', desc: 'Ausbau der Praxis für die stationäre Aufnahme von Nutztiere.' },
                            { year: '2012', title: 'Neubau Kleintierklinik', desc: 'Modernisierung der Räumlichkeiten und Anschaffung digitaler Röntgentechnik.' },
                            { year: '2020', title: 'Generationswechsel', desc: 'Erweiterung des Teams und Fokus auf spezialisierte Tiermedizin.' },
                        ].map((item, i) => (
                            <div key={i} className="relative flex items-center justify-between md:justify-center">
                                {/* Center Dot (Absolute) */}
                                <div className="absolute left-5 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-2 border-white bg-gold shadow-[0_0_0_4px_rgba(201,169,98,0.2)] z-10" />

                                {/* Desktop Layout Container (50/50 Grid) */}
                                <div className={`flex flex-col md:flex-row w-full items-center ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>

                                    {/* Empty Side / Year Side */}
                                    <div className="hidden md:flex w-1/2 px-10 justify-end md:group-odd:justify-start">
                                        <div className={`flex items-center gap-4 ${i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                                            <span className="text-gold/40 font-heading font-bold text-6xl tracking-tighter opacity-50 select-none">
                                                {item.year}
                                            </span>
                                            <div className="h-px w-12 bg-gold/30" />
                                        </div>
                                    </div>

                                    {/* Content Side */}
                                    <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${i % 2 === 0 ? 'md:pl-10 text-left' : 'md:pr-10 md:text-right'}`}>
                                        <div className={`relative bg-cream p-6 rounded-lg border border-navy/5 shadow-sm hover:shadow-md transition-shadow group ${i % 2 !== 0 ? 'md:items-end' : ''}`}>
                                            {/* Connector Line (Desktop only - absolute to stick to center) */}
                                            <div className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-10 h-px bg-gold/30 ${i % 2 === 0 ? '-left-10' : '-right-10'}`} />

                                            <div className={`flex flex-col gap-2 ${i % 2 !== 0 ? 'md:items-end' : ''}`}>
                                                <div className="flex items-center justify-between md:hidden mb-2">
                                                    <span className="text-gold font-bold font-heading text-xl">{item.year}</span>
                                                </div>
                                                <h3 className="font-heading font-bold text-navy text-xl">{item.title}</h3>
                                                <p className="text-foreground/80 text-sm font-sans leading-relaxed">
                                                    {item.desc}
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 7) FINAL CTA */}
            <section className="py-20 bg-cream text-center">
                <div className="px-6">
                    <h2 className="text-navy text-3xl font-heading font-bold mb-6 tracking-tight">
                        Wir freuen uns, Sie kennenzulernen.
                    </h2>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/kontakt" className="bg-navy text-white px-8 py-4 rounded-full font-semibold hover:bg-navy-light transition-colors shadow-lg">
                            Kontakt aufnehmen
                        </Link>
                        <a href="tel:0323910000" className="bg-white text-navy px-8 py-4 rounded-full font-semibold hover:bg-gray-50 transition-colors shadow-sm border border-navy/10 hover:border-navy">
                            Termin anfragen
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default UeberUns;

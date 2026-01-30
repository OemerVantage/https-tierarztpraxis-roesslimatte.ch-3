import PageHeader from '../components/PageHeader';
import ContactForm from '../components/ContactForm';
import { MapPin, Phone, Clock, Calendar, Car } from 'lucide-react';
import { Link } from 'react-router-dom';

const Kontakt = () => {
    return (
        <div className="bg-cream min-h-screen">
            {/* 1) HERO */}
            <PageHeader
                title="Kontakt"
                subtitle="Wir sind für Sie und Ihr Tier da"
                image="/images/asset_4.jpg"
            />

            {/* 2) KONTAKT-ÜBERSICHT (Cards) */}
            <section className="py-12 -mt-16 relative z-20 px-6">
                <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-6">
                    <div className="bg-white p-8 rounded-lg shadow-lg border border-navy/5 text-center flex flex-col items-center">
                        <div className="w-12 h-12 bg-navy rounded-full flex items-center justify-center text-gold mb-4">
                            <MapPin />
                        </div>
                        <h3 className="text-navy font-heading font-bold text-lg mb-2">Adresse</h3>
                        <p className="text-foreground/80 text-sm">
                            Tierarztpraxis Rösslimatte<br />
                            Rösslimattstrasse 15<br />
                            3270 Aarberg
                        </p>
                    </div>

                    <div className="bg-white p-8 rounded-lg shadow-lg border border-navy/5 text-center flex flex-col items-center">
                        <div className="w-12 h-12 bg-navy rounded-full flex items-center justify-center text-gold mb-4">
                            <Phone />
                        </div>
                        <h3 className="text-navy font-heading font-bold text-lg mb-2">Telefon</h3>
                        <p className="text-foreground/80 text-sm mb-4">
                            032 391 00 00
                        </p>
                        <a href="tel:0323910000" className="text-gold font-medium hover:underline text-sm">
                            Jetzt anrufen
                        </a>
                    </div>

                    <div className="bg-white p-8 rounded-lg shadow-lg border border-navy/5 text-center flex flex-col items-center">
                        <div className="w-12 h-12 bg-navy rounded-full flex items-center justify-center text-gold mb-4">
                            <Clock />
                        </div>
                        <h3 className="text-navy font-heading font-bold text-lg mb-2">Öffnungszeiten</h3>
                        <p className="text-foreground/80 text-sm">
                            Mo-Fr: 08:00–12:00 | 14:00–18:00<br />
                            Sa: 08:00–12:00
                        </p>
                    </div>
                </div>
            </section>

            {/* 3) NOTFALL BLOCK (Separate, Strong) */}
            <section className="pb-16 pt-8 bg-cream">
                <div className="w-full px-6 lg:px-10 max-w-4xl mx-auto text-center">
                    <div className="bg-navy rounded-xl p-8 lg:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border-2 border-gold">
                        <div className="text-left">
                            <h2 className="text-gold text-2xl font-heading font-bold mb-1">Notfall?</h2>
                            <p className="text-white/80 text-sm">
                                Kontaktieren Sie uns sofort bei lebensbedrohlichen Zuständen.
                            </p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <a href="tel:0323910000" className="bg-gold hover:bg-white text-navy font-bold px-6 py-3 rounded-full transition-colors text-center">
                                032 391 00 00
                            </a>
                            <Link to="/notfall" className="border border-white/20 hover:bg-white/10 text-white px-6 py-3 rounded-full transition-colors text-center">
                                Notfall-Seite
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4) & 5) & 6) INFO GRID & FORM WRAPPER */}
            <section className="py-16 lg:py-24 bg-white">
                <div className="w-full px-6 lg:px-10 max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">

                        {/* LEFT COLUMN: Map & Details */}
                        <div className="space-y-12">
                            {/* Map Card */}
                            <div className="bg-navy/5 rounded-xl overflow-hidden shadow-sm border border-navy/10 h-[300px] relative flex items-center justify-center">
                                <MapPin className="text-navy w-16 h-16 opacity-10 absolute" />
                                <div className="z-10 bg-white/80 p-2 rounded-full">
                                    <a
                                        href="https://maps.google.com/?q=Rösslimattstrasse+15+3270+Aarberg"
                                        target="_blank"
                                        className="bg-white text-navy px-6 py-3 rounded-full font-semibold shadow-lg hover:bg-gold transition-colors flex items-center gap-2"
                                    >
                                        <MapPin size={18} />
                                        Auf Google Maps öffnen
                                    </a>
                                </div>
                            </div>

                            {/* Details List */}
                            <div className="grid sm:grid-cols-2 gap-8">
                                <div>
                                    <div className="flex items-center gap-2 mb-3">
                                        <Calendar className="text-gold" />
                                        <h3 className="text-navy font-heading font-bold text-lg">Termine</h3>
                                    </div>
                                    <p className="text-foreground/80 leading-relaxed text-sm">
                                        Wir führen eine Terminsprechstunde, um Wartezeiten kurz zu halten. Bitte melden Sie sich telefonisch an.
                                    </p>
                                </div>
                                <div>
                                    <div className="flex items-center gap-2 mb-3">
                                        <Car className="text-gold" />
                                        <h3 className="text-navy font-heading font-bold text-lg">Anfahrt</h3>
                                    </div>
                                    <p className="text-foreground/80 leading-relaxed text-sm">
                                        Eigene Parkplätze direkt vor der Praxis. Der Zugang ist rollstuhlgängig.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* RIGHT COLUMN: Kontaktformular */}
                        <div className="bg-cream/50 p-8 lg:p-10 rounded-2xl border border-navy/5">
                            <h2 className="text-navy text-2xl font-heading font-bold mb-2">Nachricht senden</h2>
                            <p className="text-foreground/60 text-sm mb-6">
                                Für Terminanfragen oder allgemeine Auskünfte. <br />
                                <span className="text-red-600 font-semibold">Nicht für Notfälle nutzen!</span>
                            </p>
                            <ContactForm />
                        </div>

                    </div>
                </div>
            </section>

            {/* 8) FINAL CTA */}
            <section className="py-20 bg-navy text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -ml-32 -mb-32"></div>

                <div className="relative z-10 px-6">
                    <h2 className="text-white text-3xl font-heading font-bold mb-6 tracking-tight">
                        Rufen Sie uns an – wir helfen gerne.
                    </h2>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a href="tel:0323910000" className="bg-gold text-navy px-8 py-4 rounded-full font-semibold hover:bg-white transition-colors shadow-lg">
                            Jetzt anrufen
                        </a>
                        <a href="#termin" className="border border-white/20 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-colors">
                            Termin anfragen
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Kontakt;

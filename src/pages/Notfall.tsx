import PageHeader from '../components/PageHeader';
import { Phone, AlertTriangle, CheckCircle, Info, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Notfall = () => {
    return (
        <div className="bg-cream min-h-screen">
            {/* 1) HERO */}
            <PageHeader
                title="Notfall"
                subtitle="Schnelle Hilfe – rund um die Uhr."
                image="/images/asset_1.jpg"
            />

            {/* 2) WAS TUN IM NOTFALL (Step Guide) */}
            <section className="py-12 bg-white border-b border-navy/5">
                <div className="w-full px-6 lg:px-10 max-w-7xl mx-auto">
                    <h2 className="text-navy text-2xl font-heading font-bold mb-12 text-center">Was tun im Notfall?</h2>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { title: '1. Ruhe bewahren', desc: 'Panik überträgt sich auf das Tier.', icon: CheckCircle },
                            { title: '2. Anrufen', desc: 'Schildern Sie die Situation.', icon: Phone },
                            { title: '3. Tier sichern', desc: 'Leine, Transportbox oder Stall.', icon: AlertTriangle },
                            { title: '4. Befolgen', desc: 'Beachten Sie unsere Anweisungen.', icon: Info },
                        ].map((step, i) => (
                            <div key={i} className="flex flex-col items-center text-center gap-3">
                                <div className="w-12 h-12 bg-cream rounded-full flex items-center justify-center text-gold mb-2">
                                    <step.icon size={24} />
                                </div>
                                <h3 className="text-navy font-bold font-heading">{step.title}</h3>
                                <p className="text-sm text-foreground/80">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 3) NOTFALLNUMMERN (Very Prominent) */}
            <section className="py-16 lg:py-24 bg-navy relative overflow-hidden">
                <div className="w-full px-6 lg:px-10 max-w-5xl mx-auto relative z-10">
                    <h2 className="text-white text-3xl font-heading font-bold mb-12 text-center tracking-tight">Notfallnummern</h2>

                    <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                        {/* KLEINTIERE */}
                        <div className="bg-white rounded-2xl p-8 lg:p-10 text-center shadow-2xl transform hover:scale-105 transition-transform duration-300">
                            <h3 className="text-navy text-2xl font-heading font-bold mb-2">Kleintiere</h3>
                            <p className="text-gold text-sm font-bold uppercase tracking-widest mb-6">24h / 365 Tage</p>
                            <a href="tel:0323910000" className="block bg-navy text-white text-2xl lg:text-3xl font-bold py-4 rounded-full mb-4 hover:bg-navy-light transition-colors">
                                032 391 00 00
                            </a>
                            <p className="text-sm text-foreground/60">
                                Wir sind rund um die Uhr für Sie da.
                            </p>
                        </div>

                        {/* NUTZTIERE */}
                        <div className="bg-[#2a3442] rounded-2xl p-8 lg:p-10 text-center shadow-2xl border border-white/10 transform hover:scale-105 transition-transform duration-300">
                            <h3 className="text-white text-2xl font-heading font-bold mb-2">Nutztiere & Pferde</h3>
                            <p className="text-gold text-sm font-bold uppercase tracking-widest mb-6">Bestandeskunden</p>
                            <a href="tel:0323910000" className="block bg-gold text-navy text-2xl lg:text-3xl font-bold py-4 rounded-full mb-4 hover:bg-white transition-colors">
                                032 391 00 00
                            </a>
                            <p className="text-white/60 text-sm">
                                Exklusiv für unsere Vertragskunden.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4) WANN IST ES EIN NOTFALL? (Examples) */}
            <section className="py-16 bg-cream">
                <div className="w-full px-6 lg:px-10 max-w-4xl mx-auto">
                    <h2 className="text-navy text-2xl font-heading font-medium mb-8 text-center">Wann ist es ein Notfall?</h2>
                    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                        {['Atemnot', 'Starke Blutung', 'Verdacht auf Vergiftung', 'Krampfanfälle', 'Schwere Verletzung', 'Geburtsprobleme'].map((item) => (
                            <div key={item} className="bg-white px-6 py-4 rounded-lg border border-navy/5 text-center shadow-sm">
                                <span className="text-navy font-medium">{item}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 5) ANFAHRT / VORBEREITUNG */}
            <section className="py-16 bg-white">
                <div className="w-full px-6 lg:px-10 max-w-4xl mx-auto flex flex-col md:flex-row gap-8 items-center border border-navy/10 rounded-xl p-8 bg-cream/30">
                    <div className="w-16 h-16 bg-navy text-gold rounded-full flex items-center justify-center shrink-0">
                        <MapPin size={32} />
                    </div>
                    <div className="flex-1 text-center md:text-left">
                        <h3 className="text-navy text-xl font-heading font-bold mb-2">Anfahrt im Notfall</h3>
                        <p className="text-foreground/80 mb-2">
                            Tierarztpraxis Rösslimatte, Rösslimattstrasse 15, 3270 Aarberg.
                        </p>
                        <p className="text-sm text-foreground/60">
                            Parkplätze direkt vor der Praxis verfügbar. Eingang ebenerdig.
                        </p>
                    </div>
                    <a href="https://maps.google.com/?q=Rösslimattstrasse+15+3270+Aarberg" target="_blank" className="text-gold font-bold hover:underline shrink-0">
                        Route starten →
                    </a>
                </div>
            </section>

            {/* 6) FINAL CTA */}
            <section className="py-20 bg-gold/10 text-center">
                <div className="px-6">
                    <h2 className="text-navy text-2xl font-heading font-bold mb-6">
                        Im Notfall lieber einmal mehr anrufen.
                    </h2>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a href="tel:0323910000" className="bg-navy text-white px-8 py-4 rounded-full font-semibold hover:bg-navy-light transition-colors shadow-lg">
                            Notfallnummer wählen
                        </a>
                        <Link to="/kontakt" className="bg-white text-navy px-8 py-4 rounded-full font-semibold hover:bg-gray-50 transition-colors shadow-sm">
                            Kontakt & Öffnungszeiten
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Notfall;

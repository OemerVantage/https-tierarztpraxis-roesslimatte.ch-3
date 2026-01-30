import { useState } from 'react';
import { Plus, Minus, HelpCircle } from 'lucide-react';

const FAQ = () => {
    const questions = [
        {
            question: 'Haben Sie einen Notfalldienst?',
            answer: 'Ja, für unsere Bestandeskunden bieten wir einen 24h-Notfalldienst an. Ausserhalb der Öffnungszeiten erreichen Sie den Dienstarzt unter unserer Notfallnummer: 032 391 00 00.'
        },
        {
            question: 'Kann ich meinen Termin online buchen?',
            answer: 'Aktuell bitten wir um telefonische Terminvereinbarung, um die Dringlichkeit und den Zeitbedarf optimal einschätzen zu können. Sie können uns aber auch gerne eine Terminanfrage per Kontaktformular senden.'
        },
        {
            question: 'Machen Sie Hausbesuche?',
            answer: 'Für Grosstiere und Pferde ist unsere mobile Praxis täglich unterwegs. Bei Kleintieren bieten wir Hausbesuche in speziellen Situationen (z.B. Euthanasie) nach Absprache an.'
        },
        {
            question: 'Welche Zahlungsmöglichkeiten gibt es?',
            answer: 'Wir akzeptieren Barzahlung, EC-Karte, PostCard und gängige Kreditkarten. Stammkunden können nach Absprache auch auf Rechnung bezahlen.'
        }
    ];

    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="py-20 bg-navy text-white">
            <div className="w-full px-6 lg:px-10 max-w-4xl mx-auto">
                <div className="flex flex-col md:flex-row gap-12 items-start">
                    {/* Left: Heading */}
                    <div className="md:w-1/3">
                        <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center text-gold mb-6">
                            <HelpCircle size={24} />
                        </div>
                        <h2 className="text-3xl font-heading font-bold mb-4 tracking-tight">
                            Häufige Fragen
                        </h2>
                        <p className="text-white/70 text-sm leading-relaxed mb-6">
                            Hier finden Sie Antworten auf die wichtigsten Fragen. Wenn Sie weitere Informationen benötigen, rufen Sie uns gerne an.
                        </p>
                        <a href="/kontakt" className="text-gold font-semibold hover:text-white transition-colors text-sm inline-flex items-center gap-2">
                            Kontakt aufnehmen →
                        </a>
                    </div>

                    {/* Right: Accordion */}
                    <div className="md:w-2/3 w-full space-y-4">
                        {questions.map((item, index) => (
                            <div
                                key={index}
                                className={`rounded-lg transition-all duration-200 border ${openIndex === index
                                        ? 'bg-white/5 border-gold/30'
                                        : 'bg-transparent border-white/10 hover:border-white/20'
                                    }`}
                            >
                                <button
                                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                    className="w-full flex items-center justify-between p-6 text-left"
                                >
                                    <span className={`font-heading font-bold ${openIndex === index ? 'text-gold' : 'text-white'}`}>
                                        {item.question}
                                    </span>
                                    {openIndex === index ? (
                                        <Minus className="text-gold shrink-0" size={20} />
                                    ) : (
                                        <Plus className="text-white/50 shrink-0" size={20} />
                                    )}
                                </button>
                                <div
                                    className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-48 opacity-100 pb-6' : 'max-h-0 opacity-0'
                                        }`}
                                >
                                    <p className="text-white/70 text-sm leading-relaxed">
                                        {item.answer}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FAQ;

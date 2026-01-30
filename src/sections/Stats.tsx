import { ShieldCheck, Calendar, Users, Clock } from 'lucide-react';

const Stats = () => {
    return (
        <section className="py-16 bg-navy text-white border-y border-white/5">
            <div className="w-full px-6 lg:px-10 max-w-7xl mx-auto">
                <div className="grid md:grid-cols-4 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
                    {[
                        { icon: Calendar, value: '25+', label: 'Jahre Erfahrung' },
                        { icon: Users, value: '10k+', label: 'Zufriedene Patienten' },
                        { icon: ShieldCheck, value: '100%', label: 'Herzblut' },
                        { icon: Clock, value: '24/7', label: 'Notfalldienst' }
                    ].map((stat, i) => (
                        <div key={i} className="flex flex-col items-center pt-8 md:pt-0 px-4 group hover:bg-white/5 transition-colors rounded-lg py-4">
                            <stat.icon className="w-8 h-8 text-gold mb-3 opacity-80 group-hover:scale-110 transition-transform" />
                            <span className="text-3xl lg:text-4xl font-heading font-bold text-white mb-1">
                                {stat.value}
                            </span>
                            <span className="text-white/60 text-sm font-medium uppercase tracking-wider">
                                {stat.label}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Stats;

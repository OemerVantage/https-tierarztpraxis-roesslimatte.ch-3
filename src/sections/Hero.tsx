import { Stethoscope, Clock, PawPrint, User } from 'lucide-react';
import FeatureCard from '../components/FeatureCard';

const Hero = () => {
  const features = [
    {
      icon: Stethoscope,
      title: 'Medizinische',
      subtitle: 'Tierversorgung',
      description: 'Mit modernster Ausstattung für optimale Behandlung',
    },
    {
      icon: Clock,
      title: '24h-',
      subtitle: 'Notfalldienst',
      description: 'Rund um die Uhr für Ihre Tiere da',
    },
    {
      icon: PawPrint,
      title: 'Kleintier &',
      subtitle: 'Siedeltier Kompetenz',
      description: 'Spezialisiert auf alle Haustiere',
    },
    {
      icon: User,
      title: 'Persönliche',
      subtitle: 'Betreuung',
      description: 'Individuelle Betreuung für jedes Tier',
    },
  ];

  return (
    <section className="relative">
      {/* Hero Background */}
      <div className="relative h-[520px] lg:h-[580px]">
        <img
          src="/images/asset_1.jpg"
          alt="Tierärztin mit Pferd und Hund"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/80 via-navy/50 to-transparent" />

        {/* Hero Content */}
        <div className="absolute inset-0 flex items-center pt-16">
          <div className="w-full px-6 lg:px-10">
            <div className="max-w-lg">
              <h1 className="text-gold text-4xl lg:text-5xl font-heading font-bold mb-2 tracking-tight">
                Tierarztpraxis Rösslimatte
              </h1>
              <h2 className="text-white text-2xl lg:text-3xl font-heading font-semibold leading-tight">
                Kompetenz für Klein- &<br />
                Grossiere in Aarberg
              </h2>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-3 mt-6">
                <a
                  href="#termin"
                  className="bg-gold hover:bg-gold-dark text-navy px-5 py-2 rounded-full text-sm font-medium transition-colors duration-200"
                >
                  Termine vereinbaren
                </a>
                <a
                  href="#leistungen"
                  className="border border-white/50 hover:border-gold text-white hover:text-gold px-5 py-2 rounded-full text-sm font-medium transition-colors duration-200"
                >
                  Leistungsübersicht
                </a>
                <a
                  href="#notdienst"
                  className="border border-white/50 hover:border-gold text-white hover:text-gold px-5 py-2 rounded-full text-sm font-medium transition-colors duration-200"
                >
                  Notdienst-Informationen
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Cards - Overlapping bottom */}
      <div className="relative -mt-20 z-10 pb-8">
        <div className="w-full px-6 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                icon={feature.icon}
                title={feature.title}
                subtitle={feature.subtitle}
                description={feature.description}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

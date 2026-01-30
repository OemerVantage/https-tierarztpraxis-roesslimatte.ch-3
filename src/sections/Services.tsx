import ServiceCard from '../components/ServiceCard';

const Services = () => {
  const services = [
    {
      image: '/images/asset_2.jpg',
      title: 'Kleintierpraxis',
      description: 'Hunde, Katzen, Kaninchen, Meerschweinchen & mehr',
      cta: 'Leistungen entdecken',
      link: '/kleintiere'
    },
    {
      image: '/images/asset_3.jpg',
      title: 'Grossiterpraxis',
      description: 'Kühe, Pferde, Schafe, Ziegen & weitere Nutztiere',
      cta: 'Dienstleistungen',
      link: '/nutztiere-pferde'
    },
  ];

  return (
    <section className="bg-cream py-12 lg:py-16">
      <div className="w-full px-6 lg:px-10">
        <div className="grid md:grid-cols-2 gap-5">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              image={service.image}
              title={service.title}
              description={service.description}
              ctaLabel={service.cta}
              link={service.link}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

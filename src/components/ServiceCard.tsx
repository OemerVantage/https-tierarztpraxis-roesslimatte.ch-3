interface ServiceCardProps {
    image: string;
    title: string;
    description: string;
    ctaLabel: string;
    link?: string;
}

const ServiceCard = ({ image, title, description, ctaLabel, link = '#' }: ServiceCardProps) => {
    return (
        <div className="group relative overflow-hidden rounded-lg">
            {/* Background Image */}
            <div className="aspect-[4/3]">
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
            </div>

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/60 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300" />

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-gold text-xl font-heading font-bold mb-1">
                    {title}
                </h3>
                <p className="text-white/80 text-sm mb-4">
                    {description}
                </p>
                <a
                    href={link}
                    className="inline-block bg-white/20 hover:bg-gold border border-white/40 hover:border-gold text-white hover:text-navy px-5 py-2 rounded-full text-sm font-medium transition-all duration-300"
                >
                    {ctaLabel}
                </a>
            </div>
        </div>
    );
};

export default ServiceCard;

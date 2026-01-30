interface PageHeaderProps {
    title: string;
    subtitle?: string;
    image?: string;
}

const PageHeader = ({ title, subtitle, image = '/images/asset_1.jpg' }: PageHeaderProps) => {
    return (
        <div className="relative h-[300px] lg:h-[380px] w-full overflow-hidden">
            {/* Background Image */}
            <img
                src={image}
                alt={title}
                className="w-full h-full object-cover object-center"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-navy/70" />

            {/* Content */}
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-full max-w-7xl px-6 lg:px-10 text-center">
                    <h1 className="text-gold text-4xl lg:text-5xl font-heading font-bold mb-3 tracking-tight">
                        {title}
                    </h1>
                    {subtitle && (
                        <p className="text-white/90 text-lg lg:text-xl font-normal max-w-2xl mx-auto">
                            {subtitle}
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PageHeader;

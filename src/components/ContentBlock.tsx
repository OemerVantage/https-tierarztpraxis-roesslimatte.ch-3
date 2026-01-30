import { cn } from "@/lib/utils";

interface ContentBlockProps {
    title: string;
    content: string; // HTML or Markdown string for Rich Text later, seemingly simple string for now based on requirement
    image: string;
    imageAlt: string;
    imagePosition?: 'left' | 'right';
    background?: 'white' | 'cream';
    children?: React.ReactNode; // For additional content like buttons or lists
}

const ContentBlock = ({
    title,
    content,
    image,
    imageAlt,
    imagePosition = 'left',
    background = 'white',
    children
}: ContentBlockProps) => {
    return (
        <section className={cn(
            "py-16 lg:py-24",
            background === 'cream' ? "bg-cream" : "bg-white"
        )}>
            <div className="w-full px-6 lg:px-10 max-w-7xl mx-auto">
                <div className={cn(
                    "flex flex-col gap-10 lg:gap-16 items-center",
                    imagePosition === 'left' ? "lg:flex-row" : "lg:flex-row-reverse"
                )}>

                    {/* Image Side */}
                    <div className="w-full lg:w-1/2">
                        <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-xl">
                            <img
                                src={image}
                                alt={imageAlt}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-navy/10" /> {/* Subtle overlay for integration */}
                        </div>
                    </div>

                    {/* Text Side */}
                    <div className="w-full lg:w-1/2">
                        <h2 className="text-navy text-3xl lg:text-4xl font-heading font-bold mb-6 tracking-tight">
                            {title}
                        </h2>
                        <div className="text-foreground/80 leading-relaxed font-sans space-y-4 whitespace-pre-line">
                            {content}
                        </div>
                        {children && (
                            <div className="mt-8">
                                {children}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContentBlock;

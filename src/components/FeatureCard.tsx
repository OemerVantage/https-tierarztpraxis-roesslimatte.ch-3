import type { LucideIcon } from 'lucide-react';

interface FeatureCardProps {
    icon: LucideIcon;
    title: string;
    subtitle: string;
    description: string;
}

const FeatureCard = ({ icon: Icon, title, subtitle, description }: FeatureCardProps) => {
    return (
        <div className="bg-navy rounded-lg p-5">
            <div className="w-10 h-10 rounded-full border border-gold/60 flex items-center justify-center mb-3">
                <Icon className="w-5 h-5 text-gold" />
            </div>
            <h3 className="text-gold text-sm font-heading font-bold uppercase tracking-wide">
                {title}
            </h3>
            <h4 className="text-gold text-sm font-heading font-semibold mb-2">
                {subtitle}
            </h4>
            <p className="text-white/60 text-xs leading-relaxed">
                {description}
            </p>
        </div>
    );
};

export default FeatureCard;

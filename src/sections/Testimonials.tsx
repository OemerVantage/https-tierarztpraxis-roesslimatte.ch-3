import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
    const reviews = [
        {
            name: 'Sarah M.',
            pet: 'Katze Luna',
            text: 'Das Team ist unglaublich einfühlsam. Luna hat sich trotz ihrer Angst wohlgefühlt.',
            rating: 5
        },
        {
            name: 'Thomas K.',
            pet: 'Golden Retriever Balu',
            text: 'Kompetent, freundlich und immer erreichbar. Wir fühlen uns bestens aufgehoben.',
            rating: 5
        },
        {
            name: 'Familie Weber',
            pet: 'Kaninchen Hoppel',
            text: 'Tolle Beratung zur artgerechten Haltung und Ernährung. Sehr zu empfehlen!',
            rating: 5
        }
    ];

    return (
        <section className="py-20 bg-white">
            <div className="w-full px-6 lg:px-10 max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-navy text-3xl lg:text-4xl font-heading font-bold mb-4 tracking-tight">
                        Das sagen Tierhalter
                    </h2>
                    <p className="text-foreground/80 font-sans max-w-xl mx-auto">
                        Ihr Vertrauen ist unser grösster Ansporn.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {reviews.map((review, i) => (
                        <div key={i} className="bg-cream/30 p-8 rounded-lg border border-navy/5 relative hover:shadow-lg transition-shadow">
                            <Quote className="absolute top-6 right-6 text-gold/20 w-10 h-10" />
                            <div className="flex gap-1 mb-4 text-gold">
                                {[...Array(review.rating)].map((_, r) => (
                                    <Star key={r} size={16} fill="currentColor" />
                                ))}
                            </div>
                            <p className="text-navy text-lg font-heading font-medium mb-6 leading-relaxed italic">
                                "{review.text}"
                            </p>
                            <div>
                                <h4 className="text-navy font-bold font-heading">{review.name}</h4>
                                <span className="text-xs text-foreground/60 uppercase tracking-wider font-semibold">
                                    {review.pet}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;

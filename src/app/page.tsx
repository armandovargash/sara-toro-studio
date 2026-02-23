import Hero from '../components/Hero';
import PortfolioSection from '../components/PortfolioSection';
import CallToAction from '../components/CallToAction';

export default function HomePage() {
    return (
        <div className="bg-primary min-h-screen">
            <Hero
                title="Sara Toro Studio"
                subtitle="Fine Art & Strategic Design"
                description="Translating brand essence into bespoke visual art and licensing solutions for high-end fashion, textiles, and hospitality."
                cta1Text="Custom Projects"
                cta1Link="/contact"
                cta2Text="Art Licensing"
                cta2Link="/shop"
            />

            <section className="py-24 bg-secondary text-primary">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-4xl md:text-5xl font-serif font-light mb-8 tracking-wide">
                        The Intersection of Art and Strategy
                    </h2>
                    <div className="w-16 h-px bg-accent mx-auto mb-8"></div>
                    <p className="text-lg md:text-xl font-sans max-w-3xl mx-auto leading-relaxed text-neutral">
                        Sara Toro Studio is where exceptional artistic vision meets the discipline of high-level Product Management. We create evocative art that tells stories, differentiates brands, and resonates deeply with clientele in the demanding textile, apparel, and hospitality sectors.
                    </p>
                </div>
            </section>

            <div className="bg-primary py-12">
                <PortfolioSection
                    title="Featured Works"
                    description="A curated selection of our recent artistic endeavors."
                />
            </div>

            <section className="py-24 bg-[#111111] text-secondary border-t border-gray-800">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-4xl md:text-5xl font-serif font-light mb-8 tracking-wide">
                        Ready-to-License Art
                    </h2>
                    <div className="w-16 h-px bg-accent mx-auto mb-8"></div>
                    <p className="text-lg md:text-xl font-sans max-w-3xl mx-auto leading-relaxed text-gray-400 mb-12">
                        Access a highly curated catalog of fine art illustrations ready to breathe life into your product lines. With flexible licensing models, we provide immediate visual assets to accelerate your development cycles and elevate your collections.
                    </p>
                    <CallToAction text="Explore The Catalog" link="/shop" />
                </div>
            </section>
        </div>
    );
}
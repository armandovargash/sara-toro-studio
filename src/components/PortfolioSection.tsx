import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { portfolioData } from '../lib/portfolioData';

interface PortfolioSectionProps {
    title?: string;
    description?: string;
    showAll?: boolean;
}

export default function PortfolioSection({
    title = 'Selected Works',
    description = 'A curated selection of bespoke illustrations created for leading brands.',
    showAll = false,
}: PortfolioSectionProps) {
    const itemsToShow = showAll ? portfolioData : portfolioData.slice(0, 3);

    return (
        <section className="py-24 bg-[#1A1A1A] text-secondary">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-serif font-light tracking-wide mb-4">{title}</h2>
                    <div className="w-16 h-px bg-accent mx-auto mb-6" />
                    {description && (
                        <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">{description}</p>
                    )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {itemsToShow.map((item) => (
                        <div key={item.id} className="group overflow-hidden bg-[#111111]">
                            <div className="relative w-full h-72 overflow-hidden">
                                <Image
                                    src={item.imageUrl}
                                    alt={item.title}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>
                            <div className="p-6 border-t border-gray-800">
                                <p className="text-xs tracking-widest uppercase text-accent mb-2">{item.category}</p>
                                <h3 className="text-xl font-serif font-light text-secondary mb-1">{item.title}</h3>
                                <p className="text-sm text-gray-500">{item.client}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {!showAll && (
                    <div className="text-center mt-16">
                        <Link
                            href="/portfolio"
                            className="inline-block border border-accent text-accent text-sm tracking-widest uppercase px-10 py-4 hover:bg-accent hover:text-primary transition duration-300"
                        >
                            View All Works
                        </Link>
                    </div>
                )}
            </div>
        </section>
    );
}
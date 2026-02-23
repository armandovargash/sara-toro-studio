import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { portfolioData } from '../lib/portfolioData';

interface PortfolioSectionProps {
    title?: string;
    description?: string;
    showAll?: boolean;
}

export default function PortfolioSection({ title = 'Nuestro Portfolio', description = 'Una muestra de nuestro trabajo creativo que transforma marcas y espacios.', showAll = false }: PortfolioSectionProps) {
    const itemsToShow = showAll ? portfolioData : portfolioData.slice(0, 3); // Show top 3 on homepage, all on portfolio page.

    return (
        <section className="py-16 bg-white text-neutral">
            <div className="container mx-auto px-4">
                <h2 className="text-4xl font-serif text-center mb-8 text-primary">{title}</h2>
                {description && (
                    <p className="text-lg text-center max-w-3xl mx-auto mb-12 leading-relaxed">{description}</p>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {itemsToShow.map(item => (
                        <div key={item.id} className="bg-secondary rounded-lg shadow-lg overflow-hidden group">
                            <div className="relative w-full h-64">
                                <Image src={item.imageUrl} alt={item.title} layout="fill" objectFit="cover" className="transition-transform duration-300 group-hover:scale-105" />
                            </div>
                            <div className="p-6">
                                <h3 className="text-2xl font-serif mb-2 text-primary group-hover:text-accent transition duration-300">{item.title}</h3>
                                <p className="text-md mb-2 text-neutral-700"><strong>Cliente:</strong> {item.client}</p>
                                <p className="text-md text-neutral-600"><strong>Categoría:</strong> {item.category}</p>
                                <p className="text-sm text-gray-500 mt-4">{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="text-center mt-12">
                    {!showAll && (
                        <Link href="/portfolio" className="bg-primary text-white py-3 px-8 rounded-lg text-lg hover:bg-accent transition duration-300 transform hover:scale-105 shadow-lg">
                            Ver Portfolio Completo
                        </Link>
                    )}
                </div>
            </div>
        </section>
    );
}
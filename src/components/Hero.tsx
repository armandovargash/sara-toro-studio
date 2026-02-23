import React from 'react';
import Link from 'next/link';

interface HeroProps {
    title: string;
    subtitle: string;
    description: string;
    cta1Text: string;
    cta1Link: string;
    cta2Text: string;
    cta2Link: string;
}

export default function Hero({ title, subtitle, description, cta1Text, cta1Link, cta2Text, cta2Link }: HeroProps) {
    return (
        <div className="relative bg-[#1A1A1A] text-secondary py-32 md:py-48 overflow-hidden">
            <div className="container mx-auto px-4 text-center relative z-10">
                <h1 className="text-6xl md:text-8xl font-serif font-light text-secondary leading-tight mb-6 animate-fade-in-up tracking-wider">
                    {title}
                </h1>
                <h2 className="text-2xl md:text-3xl font-sans text-accent mb-8 animate-fade-in-up delay-200 tracking-widest uppercase">
                    {subtitle}
                </h2>
                <p className="text-lg md:text-xl font-sans max-w-3xl mx-auto mb-12 leading-relaxed animate-fade-in-up delay-400 text-gray-300">
                    {description}
                </p>
                <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6 animate-fade-in-up delay-600">
                    <Link href={cta1Link} className="bg-accent text-primary text-lg font-medium py-4 px-10 rounded-sm hover:bg-white transition duration-300 transform hover:scale-105 shadow-2xl">
                        {cta1Text}
                    </Link>
                    <Link href={cta2Link} className="bg-transparent border border-accent text-accent text-lg font-medium py-4 px-10 rounded-sm hover:bg-accent hover:text-primary transition duration-300 transform hover:scale-105">
                        {cta2Text}
                    </Link>
                </div>
            </div>

            {/* Subtle overlay gradient for depth */}
            <div className="absolute inset-0 z-0 bg-gradient-to-b from-transparent to-[#111111] opacity-80"></div>
        </div>
    );
}
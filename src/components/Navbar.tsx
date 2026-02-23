'use client';
import React, { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: 'Works', href: '/portfolio' },
        { name: 'Licensing', href: '/licensing' },
        { name: 'Studio', href: '/about' },
    ];

    return (
        <nav className="bg-[#111111] border-b border-gray-800 py-6 sticky top-0 z-50">
            <div className="container mx-auto px-6 flex justify-between items-center">

                {/* Mobile Menu Button */}
                <div className="md:hidden">
                    <button onClick={() => setIsOpen(!isOpen)} className="text-secondary focus:outline-none">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            {isOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12"></path>
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 6h16M4 12h16M4 18h16"></path>
                            )}
                        </svg>
                    </button>
                </div>

                {/* Desktop Links (Left) */}
                <div className="hidden md:flex space-x-8 items-center flex-1">
                    {navLinks.map((link) => (
                        <Link key={link.name} href={link.href} className="text-sm tracking-widest uppercase text-gray-400 hover:text-accent transition duration-300">
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Logo (Center) */}
                <div className="flex-1 flex justify-center">
                    <Link href="/" className="flex items-center">
                        <span className="text-2xl tracking-widest font-serif font-light text-secondary uppercase">Sara Toro</span>
                    </Link>
                </div>

                {/* CTA (Right) */}
                <div className="hidden md:flex flex-1 justify-end">
                    <Link href="/contact" className="text-sm tracking-widest uppercase text-primary bg-accent px-6 py-2 hover:bg-white transition duration-300">
                        Inquire
                    </Link>
                </div>

                {/* Mobile CTA Placeholder for symmetry if needed */}
                <div className="md:hidden flex-1 flex justify-end">
                    <Link href="/contact" className="text-xs tracking-widest uppercase text-accent border border-accent px-3 py-1 hover:bg-accent hover:text-primary transition duration-300">
                        Inquire
                    </Link>
                </div>

            </div>

            {/* Mobile Menu Dropdown */}
            {isOpen && (
                <div className="md:hidden bg-[#111111] border-b border-gray-800 py-6 absolute w-full left-0 mt-6">
                    <div className="flex flex-col items-center space-y-6">
                        {navLinks.map((link) => (
                            <Link key={link.name} href={link.href} onClick={() => setIsOpen(false)} className="text-sm tracking-widest uppercase text-gray-400 hover:text-accent transition duration-300">
                                {link.name}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
}
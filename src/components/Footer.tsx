import React from 'react';
import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-[#111111] text-gray-400 py-16 border-t border-gray-800">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

                    <div className="col-span-1 md:col-span-2">
                        <Link href="/" className="text-2xl font-serif font-light text-secondary uppercase tracking-widest hover:text-white transition duration-300">
                            Sara Toro
                        </Link>
                        <p className="text-sm mt-4 max-w-sm tracking-wide leading-relaxed">
                            Fine Art & Strategic Design. Translating brand essence into bespoke visual art and licensing solutions for high-end fashion, textiles, and hospitality.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-secondary font-sans text-xs tracking-widest uppercase mb-4">Studio</h4>
                        <ul className="space-y-3">
                            <li><Link href="/about" className="hover:text-accent transition duration-300">About</Link></li>
                            <li><Link href="/portfolio" className="hover:text-accent transition duration-300">Selected Works</Link></li>
                            <li><Link href="/licensing" className="hover:text-accent transition duration-300">Art Licensing</Link></li>
                            <li><Link href="/contact" className="hover:text-accent transition duration-300">Inquire</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-secondary font-sans text-xs tracking-widest uppercase mb-4">Social</h4>
                        <ul className="space-y-3">
                            <li><a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition duration-300">Instagram</a></li>
                            <li><a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition duration-300">LinkedIn</a></li>
                            <li><a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition duration-300">Pinterest</a></li>
                        </ul>
                    </div>

                </div>

                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs tracking-widest uppercase">
                    <p>&copy; {new Date().getFullYear()} Sara Toro Studio. All Rights Reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <Link href="/privacy" className="hover:text-accent transition duration-300">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-accent transition duration-300">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
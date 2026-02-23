'use client';
import React, { useState } from 'react';

export default function ContactForm() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setStatus('submitting');
        try {
            await new Promise((resolve) => setTimeout(resolve, 1000));
            setStatus('success');
            setFormData({ name: '', email: '', subject: '', message: '' });
        } catch (error) {
            console.error('Failed to submit form:', error);
            setStatus('error');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div>
                <label htmlFor="name" className="block text-sm font-medium tracking-widest uppercase text-gray-400 mb-1">
                    Name
                </label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="mt-1 block w-full px-4 py-3 bg-[#1A1A1A] border border-gray-700 text-secondary focus:ring-1 focus:ring-accent focus:border-accent outline-none transition"
                />
            </div>

            <div>
                <label htmlFor="email" className="block text-sm font-medium tracking-widest uppercase text-gray-400 mb-1">
                    Email
                </label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="mt-1 block w-full px-4 py-3 bg-[#1A1A1A] border border-gray-700 text-secondary focus:ring-1 focus:ring-accent focus:border-accent outline-none transition"
                />
            </div>

            <div>
                <label htmlFor="subject" className="block text-sm font-medium tracking-widest uppercase text-gray-400 mb-1">
                    Subject
                </label>
                <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="mt-1 block w-full px-4 py-3 bg-[#1A1A1A] border border-gray-700 text-secondary focus:ring-1 focus:ring-accent focus:border-accent outline-none transition"
                />
            </div>

            <div>
                <label htmlFor="message" className="block text-sm font-medium tracking-widest uppercase text-gray-400 mb-1">
                    Message
                </label>
                <textarea
                    id="message"
                    name="message"
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="mt-1 block w-full px-4 py-3 bg-[#1A1A1A] border border-gray-700 text-secondary focus:ring-1 focus:ring-accent focus:border-accent outline-none transition"
                />
            </div>

            <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full bg-accent text-primary py-4 px-6 text-sm tracking-widest uppercase font-medium hover:bg-white transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {status === 'submitting' ? 'Sending...' : 'Send Inquiry'}
            </button>

            {status === 'success' && (
                <p className="mt-4 text-center text-green-400 tracking-wide">
                    Message sent successfully. We will be in touch shortly.
                </p>
            )}
            {status === 'error' && (
                <p className="mt-4 text-center text-red-400 tracking-wide">
                    There was an error sending your message. Please try again.
                </p>
            )}
        </form>
    );
}
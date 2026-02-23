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
        console.log('Form data submitted:', formData);
        try {
            await new Promise(resolve => setTimeout(resolve, 1000));
            setStatus('success');
            setFormData({ name: '', email: '', subject: '', message: '' });
        } catch (error) {
            console.error('Failed to submit form:', error);
            setStatus('error');
        }
    };

    const getMailtoLink = () => {
        const { name, email, subject, message } = formData;
        return `mailto:info@saratorostudio.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\nMessage: ${message}`)}`;
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <p className="text-sm text-neutral-600 mb-6">Para proyectos personalizados, utilice este formulario. Para consultas sobre licencias, por favor visite nuestra página de <a href="/licensing" className="text-primary hover:underline">Licencias</a> o <a href="/shop" className="text-primary hover:underline">Tienda</a>.</p>
            <div>
                <label htmlFor="name" className="block text-lg font-sans font-medium text-neutral">Nombre</label>
                <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary sm:text-base" />
            </div>
            <div>
                <label htmlFor="email" className="block text-lg font-sans font-medium text-neutral">Email</label>
                <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary sm:text-base" />
            </div>
            <div>
                <label htmlFor="subject" className="block text-lg font-sans font-medium text-neutral">Asunto</label>
                <input type="text" id="subject" name="subject" value={formData.subject} onChange={handleChange} required className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary sm:text-base" />
            </div>
            <div>
                <label htmlFor="message" className="block text-lg font-sans font-medium text-neutral">Mensaje</label>
                <textarea id="message" name="message" rows={5} value={formData.message} onChange={handleChange} required className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary sm:text-base"></textarea>
            </div>
            <button type="submit" disabled={status === 'submitting'} className="w-full bg-primary text-white py-3 px-6 rounded-lg text-lg font-semibold hover:bg-accent transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed">
                {status === 'submitting' ? 'Enviando...' : 'Enviar Mensaje'}
            </button>
            {status === 'success' && (<p className="mt-4 text-center text-green-600">¡Mensaje enviado con éxito! Nos pondremos en contacto pronto.</p>)}
            {status === 'error' && (<p className="mt-4 text-center text-red-600">Error al enviar el mensaje. Por favor, inténtelo de nuevo o <a href={getMailtoLink()} className="text-primary hover:underline">envíenos un email directamente</a>.</p>)}
        </form>
    );
}
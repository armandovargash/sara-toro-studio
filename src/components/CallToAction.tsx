import Link from 'next/link';

interface CallToActionProps {
    text: string;
    link: string;
}

export default function CallToAction({ text, link }: CallToActionProps) {
    return (
        <Link href={link} className="inline-block bg-primary text-white py-3 px-8 rounded-lg text-lg font-semibold hover:bg-accent transition duration-300 transform hover:-translate-y-1 shadow-md">
            {text}
        </Link>
    );
}

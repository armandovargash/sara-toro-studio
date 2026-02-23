import Link from 'next/link';

interface CallToActionProps {
    text: string;
    link: string;
}

export default function CallToAction({ text, link }: CallToActionProps) {
    return (
        <Link
            href={link}
            className="inline-block border border-accent text-accent text-sm tracking-widest uppercase px-10 py-4 hover:bg-accent hover:text-primary transition duration-300"
        >
            {text}
        </Link>
    );
}

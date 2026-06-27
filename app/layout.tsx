import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Next Store',
    description: 'A simple SSR e-commerce site built with Next.js for learning.',
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}

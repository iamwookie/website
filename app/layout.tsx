import './globals.css';

import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { MotionConfig } from 'motion/react'; // client component, safe in this server layout (motion/react-client only has motion.* components)
import type { Metadata, Viewport } from 'next';
import dynamic from 'next/dynamic';
import { Roboto_Mono } from 'next/font/google';

const Echoes = dynamic(() => import('@components/Echoes'));
import Footer from '@components/Footer';
import Header from '@components/Header';
import Orchestrator from '@components/Orchestrator';
import * as Toast from '@components/ui/Toast';

const robotoMono = Roboto_Mono({ subsets: ['latin'] });

export const metadata: Metadata = {
    metadataBase: new URL('https://bil.al'),
    authors: [{ name: 'Bilal', url: 'https://bil.al' }],
    openGraph: {
        title: '( ͡° ͜ʖ ͡°)',
        description: 'A person on this planet.',
        url: 'https://bil.al',
        locale: 'en_GB',
        type: 'website',
    },
};

export const viewport: Viewport = {
    themeColor: 'black',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <body className={robotoMono.className}>
                <div className="root">
                    <Toast.Provider>
                        <MotionConfig reducedMotion="user">
                            {/* Main content */}
                            <Orchestrator>
                                <Header />

                                {children}

                                <Footer />
                            </Orchestrator>

                            {/* Echo mask */}
                            <Echoes />

                            {/* UI */}
                            <Toast.Wrapper />
                        </MotionConfig>

                        {/* Extras */}
                        <Analytics />
                        <SpeedInsights />
                    </Toast.Provider>
                </div>
            </body>
        </html>
    );
}

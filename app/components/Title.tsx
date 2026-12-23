'use client';

import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

import { usePhase } from '@components/Orchestrator';

const MotionLink = motion.create(Link);

const letters = [
    { id: 0, content: 'b' },
    { id: 1, content: 'i' },
    { id: 2, content: 'l' },
    { id: 3, content: '.' },
    { id: 4, content: 'a' },
    { id: 5, content: 'l' },
];

// animation time: ~2s (dot collapses 1.4s after the chrome phase starts, or after mount on direct loads)

export default function Title() {
    const [items, setItems] = useState(letters);
    const { phase } = usePhase();
    const shown = phase === 'chrome' || phase === 'direct'; // final phases, so this only turns true once

    useEffect(() => {
        if (!shown) return;
        const timer = setTimeout(() => setItems(letters.filter(({ id }) => id !== 3)), 1400);
        return () => clearTimeout(timer);
    }, [shown]);

    return (
        <MotionLink
            whileHover={{ opacity: 0.5 }}
            whileTap={{ opacity: 0.5 }}
            href="/"
            aria-label="Home"
            className="flex items-center justify-center text-2xl"
        >
            <AnimatePresence>
                {items.map(({ id, content }) => (
                    <motion.span key={id} layout exit={{ opacity: 0 }}>
                        {content}
                    </motion.span>
                ))}
            </AnimatePresence>
        </MotionLink>
    );
}

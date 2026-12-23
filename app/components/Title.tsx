'use client';

import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';

const MotionLink = motion.create(Link);

const letters = [
    { id: 0, content: 'b' },
    { id: 1, content: 'i' },
    { id: 2, content: 'l' },
    { id: 3, content: '.' },
    { id: 4, content: 'a' },
    { id: 5, content: 'l' },
];

// animation time: ~0.7s (dot fades out, then the letters close the gap, once the header has faded in)

export default function Title({ collapsed }: { collapsed: boolean }) {
    const items = collapsed ? letters.filter(({ content }) => content !== '.') : letters;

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

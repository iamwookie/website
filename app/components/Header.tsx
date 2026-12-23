import * as motion from 'motion/react-client'; // motion import for server components

import { variantsFor } from '@components/variants';

import Title from './Title';

// animation time: ~0.4s (chrome phase), instant on direct loads of other pages

const variants = variantsFor(
    'chrome',
    { opacity: 0, y: -10 },
    { opacity: 1, y: 0, transition: { duration: 0.4 } },
    { opacity: 1, y: 0, transition: { duration: 0 } },
);

export default function Header() {
    return (
        <motion.header
            initial={false} // render the current phase on the server: visible on direct loads, so the home link never waits for JS
            variants={variants}
            className="fixed z-10 flex w-full items-center justify-center py-4"
        >
            <Title />
        </motion.header>
    );
}

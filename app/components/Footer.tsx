import * as motion from 'motion/react-client'; // motion import for server components

import { variantsFor } from '@components/variants';
import PKFlag from '@public/assets/pk_flag.svg';
import PSFlag from '@public/assets/ps_flag.svg';

// animation time: ~0.4s (chrome phase), instant on direct loads of other pages

const variants = variantsFor(
    'chrome',
    { opacity: 0, y: 10 },
    { opacity: 1, y: 0, transition: { duration: 0.4 } },
    { opacity: 1, y: 0, transition: { duration: 0 } },
);

export default async function Footer() {
    return (
        <motion.footer
            initial={false} // render the current phase on the server: visible on direct loads, same as the header
            variants={variants}
            className="fixed bottom-0 z-10 flex w-full flex-col gap-4 px-4 py-4"
        >
            <div className="flex w-full items-center justify-center gap-2">
                <PKFlag width={32} height={24} className="rounded-xs" />
                <PSFlag width={32} height={24} className="rounded-xs" />
            </div>
        </motion.footer>
    );
}

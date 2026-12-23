import * as motion from 'motion/react-client'; // motion import for server components

import { variantsFor } from '@components/variants';

// animation time: ~0.8s (container reveals top to bottom)

// opens like a page revealing itself: one height animation, clipping its items until it is fully open
const containerVariants = variantsFor(
    'hero',
    { height: 0, marginTop: -16, overflow: 'hidden' }, // -16px margin to offset gap-4 on the section
    {
        height: 'auto',
        marginTop: 0,
        transition: { duration: 0.8, ease: 'easeInOut' },
        transitionEnd: { overflow: 'visible' }, // stop clipping hover effects once revealed
    },
);

export default function Hero({ children }: { children: React.ReactNode }) {
    return (
        <motion.div variants={containerVariants}>
            {/* separate from the clip, so its closed height uncovers the items rather than squeezing them */}
            <div className="flex flex-col items-center gap-4">{children}</div>
        </motion.div>
    );
}

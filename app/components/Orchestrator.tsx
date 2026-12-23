'use client';

import { motion, type AnimationDefinition } from 'motion/react';
import { usePathname } from 'next/navigation';
import { createContext, useCallback, useContext, useMemo, useState } from 'react';

import { nextPhase, phaseForPath, type Phase } from '@components/variants';

// animation time (first load of '/'): thought (no entrance, skeleton until it has loaded in)
// -> socials ~1.6s (0.2s pause, then row expands, icons stagger in from the centre)
// -> hero ~0.8s (container reveals top to bottom)
// -> chrome 0.4s (header and footer fade in), then the title dot collapses (~0.7s)

const PhaseContext = createContext<{ phase: Phase; complete: (completed: AnimationDefinition) => void }>({
    phase: 'direct',
    complete: () => {},
});

export const usePhase = () => useContext(PhaseContext);

export default function Orchestrator({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const [phase, setPhase] = useState<Phase>(() => (pathname === '/' ? 'thought' : 'direct'));

    const settled = phaseForPath(pathname, phase);
    if (settled !== phase) setPhase(settled); // adjusted while rendering rather than in an effect (react.dev: "You Might Not Need an Effect")

    const complete = useCallback((completed: AnimationDefinition) => setPhase((current) => nextPhase(current, completed)), []);
    const value = useMemo(() => ({ phase, complete }), [phase, complete]);

    return (
        <PhaseContext value={value}>
            {/* variant labels propagate to every motion descendant */}
            <motion.div
                className="contents"
                initial="thought"
                animate={phase}
                // fires once every child has finished the phase; 'thought' is completed by ThoughtText instead
                onAnimationComplete={(definition) => definition !== 'thought' && complete(definition)}
            >
                {children}
            </motion.div>
        </PhaseContext>
    );
}

import type { AnimationDefinition, Variant, Variants } from 'motion/react';

// shared by server and client components, so it must not be a 'use client' module

export type Phase = 'thought' | 'socials' | 'hero' | 'chrome' | 'direct'; // 'direct' = first load on a page other than '/'

export const PHASES: Phase[] = ['thought', 'socials', 'hero', 'chrome']; // order of the first load of '/'

// moves on to the next phase once the current one has completed; the last phase and 'direct' are final
export function nextPhase(current: Phase, completed: AnimationDefinition): Phase {
    if (current === 'direct') return current; // direct loads have no sequence to advance through
    const index = PHASES.indexOf(current);
    return completed === current && index < PHASES.length - 1 ? PHASES[index + 1] : current;
}

// leaving '/' before the sequence has finished skips to its end, so the next page's header and footer still appear
export function phaseForPath(pathname: string, current: Phase): Phase {
    return pathname === '/' || current === 'direct' ? current : 'chrome';
}

// hidden before `at`, visible from it onwards; direct loads use `direct` (defaults to visible)
export function variantsFor(at: Phase, hidden: Variant, visible: Variant, direct: Variant = visible): Variants {
    const index = PHASES.indexOf(at);
    return { ...Object.fromEntries(PHASES.map((phase, i) => [phase, i < index ? hidden : visible])), direct };
}

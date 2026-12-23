'use client';

import { Toast } from '@base-ui/react/toast';
import { motion, stagger } from 'motion/react';

import { variantsFor } from '@components/variants';
import data from '@data/social.json';
import DiscordIcon from '@public/assets/icons/discord.svg';
import GitHubIcon from '@public/assets/icons/github.svg';
import LetterboxdIcon from '@public/assets/icons/letterboxd.svg';
import LinkedInIcon from '@public/assets/icons/linkedin.svg';
import SpotifyIcon from '@public/assets/icons/spotify.svg';
import SteamIcon from '@public/assets/icons/steam.svg';

// animation time: ~1.6s (socials phase, 0.2s pause after the thought, then row expands while icons slide in from the sides, staggered from the centre)

const PAUSE = 0.2; // after the thought and author have loaded in

const listVariants = variantsFor(
    'socials',
    { height: 0, marginTop: -16 }, // -16px margin to offset gap-4 on the section
    {
        height: 'auto',
        marginTop: 0,
        // children don't inherit delay, hence startDelay
        transition: { delay: PAUSE, duration: 0.6, ease: 'easeOut', delayChildren: stagger(0.4, { from: 'center', startDelay: PAUSE }) },
    },
);

const slideIn = (x: number) =>
    variantsFor('socials', { opacity: 0, x }, { opacity: 1, x: 0, transition: { type: 'spring', bounce: 0.2, duration: 0.4 } });

const rightVariants = slideIn(-200);
const leftVariants = slideIn(200);

export default function Socials() {
    const toastManager = Toast.useToastManager();

    const copyDiscord = () => {
        navigator.clipboard.writeText(data.discord);

        toastManager.add({
            title: 'Copied!',
            description: 'Username has been copied to your clipboard.',
            type: 'success',
        });
    };

    // hover and tap live inside each li: on the li they would interrupt its entrance, and the load-in would never finish
    return (
        <motion.ul variants={listVariants} className="flex w-full flex-wrap items-center justify-center gap-4 overflow-hidden">
            <motion.li variants={rightVariants}>
                <motion.a
                    href={data.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label="LinkedIn Link"
                    className="block h-9 w-9 md:h-7 md:w-7"
                    whileHover={{ opacity: 0.5, scale: 1.05 }}
                    whileTap={{ opacity: 0.5, scale: 0.95 }}
                >
                    <LinkedInIcon fill="currentColor" className="h-9 w-9 md:h-7 md:w-7" />
                </motion.a>
            </motion.li>

            <motion.li variants={rightVariants}>
                <motion.a
                    href={data.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label="GitHub Link"
                    className="block h-9 w-9 md:h-7 md:w-7"
                    whileHover={{ opacity: 0.5, scale: 1.05 }}
                    whileTap={{ opacity: 0.5, scale: 0.95 }}
                >
                    <GitHubIcon fill="currentColor" className="h-9 w-9 md:h-7 md:w-7" />
                </motion.a>
            </motion.li>

            <motion.li variants={rightVariants}>
                <motion.a
                    href={data.steam}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label="Steam Link"
                    className="block h-9 w-9 md:h-7 md:w-7"
                    whileHover={{ opacity: 0.5, scale: 1.05 }}
                    whileTap={{ opacity: 0.5, scale: 0.95 }}
                >
                    <SteamIcon fill="currentColor" className="h-9 w-9 md:h-7 md:w-7" />
                </motion.a>
            </motion.li>

            <motion.li variants={leftVariants}>
                <motion.a
                    href={data.letterboxd}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label="Letterboxd Link"
                    className="block h-9 w-9 md:h-7 md:w-7"
                    whileHover={{ opacity: 0.5, scale: 1.05 }}
                    whileTap={{ opacity: 0.5, scale: 0.95 }}
                >
                    <LetterboxdIcon className="h-9 w-9 md:h-7 md:w-7" />
                </motion.a>
            </motion.li>

            <motion.li variants={leftVariants}>
                <motion.a
                    href={data.spotify}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label="Spotify Link"
                    className="text-spotify block h-9 w-9 md:h-7 md:w-7"
                    whileHover={{ opacity: 0.5, scale: 1.05 }}
                    whileTap={{ opacity: 0.5, scale: 0.95 }}
                >
                    <SpotifyIcon fill="currentColor" className="h-9 w-9 md:h-7 md:w-7" />
                </motion.a>
            </motion.li>

            <motion.li variants={leftVariants}>
                <motion.button
                    onClick={copyDiscord}
                    aria-label="Copy Discord Tag"
                    className="text-discord flex h-11 w-11 items-center justify-center md:h-9 md:w-9"
                    whileHover={{ opacity: 0.5, scale: 1.05 }}
                    whileTap={{ opacity: 0.5, scale: 0.95 }}
                >
                    <DiscordIcon fill="currentColor" className="h-11 w-11 md:h-9 md:w-9" />
                </motion.button>
            </motion.li>
        </motion.ul>
    );
}

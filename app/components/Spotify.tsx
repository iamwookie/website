'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import useSWR from 'swr';

import type { SpotifyData } from '@/types';
import SpotifyIcon from '@public/assets/icons/spotify.svg';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

// animation time: ~0.6s (expands on mount, so music starting after the page has loaded glides in), ~0.6s (track changes)
// on first load it has already expanded inside the closed hero container, which then reveals it

export default function Spotify() {
    const { data, error } = useSWR<SpotifyData | null>('/api/spotify/playing', fetcher, {
        revalidateOnFocus: false,
        refreshInterval: 5_000,
    });

    if (!data || error) return null;

    return (
        <motion.a
            href={data.url}
            target="_blank"
            rel="noreferrer noopener"
            className="mx-auto block overflow-hidden select-none"
            initial={{
                height: 0,
                marginTop: -16, // -16px margin to offset gap-4 on the container
                opacity: 0,
                transition: { out: { delay: 0.2, duration: 0.4, ease: 'easeOut' } }, // out: only used for the mount expand, so hover, tap and layout stay instant
            }}
            animate={{ height: 'auto', marginTop: 0, opacity: 1 }}
            whileHover={{ opacity: 0.5, scale: 1.05 }}
            whileTap={{ opacity: 0.5, scale: 0.95 }}
            layout // animate size changes between tracks
            layoutDependency={data.url} // only measure when the track changes
        >
            <div className="relative overflow-hidden rounded-xl bg-zinc-900 p-4 shadow-lg">
                {/* Background gradient */}
                <div className="from-spotify/10 absolute inset-0 bg-linear-to-br to-blue-500/10" />

                {/* Content */}
                <div className="relative z-10 flex flex-row gap-4">
                    {/* Album cover and icon */}
                    <div
                        key={data.image} // re-render only when the image changes
                        className="flex items-center justify-center"
                    >
                        <div className="relative">
                            {data.image && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.2, duration: 0.4 }}
                                >
                                    <Image
                                        src={data.image}
                                        alt="Album Cover"
                                        width={52}
                                        height={52}
                                        placeholder="blur"
                                        blurDataURL={data.blurDataURL}
                                        className="rounded-xl shadow-lg"
                                    />
                                </motion.div>
                            )}

                            <motion.div
                                // element props
                                className="bg-spotify absolute -top-2 -right-2 rounded-full p-1 shadow-lg"
                                // motion props
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.4, duration: 0.4 }}
                            >
                                <SpotifyIcon size={16} className="h-4 w-4 text-black" />
                            </motion.div>
                        </div>
                    </div>

                    {/* Track details */}
                    <motion.div
                        key={`${data.name}-${data.artists}`} // dual key ensures re-render only when both name and artists change
                        className="flex flex-col justify-center gap-1"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.2 }}
                    >
                        <h3 className="text-xs font-semibold text-green-400">Now Playing</h3>
                        <h3 className="text-xs font-medium text-white">{data.name}</h3>
                        <h3 className="text-xs text-gray-400">{data.artists}</h3>
                    </motion.div>
                </div>
            </div>
        </motion.a>
    );
}

'use client';

import { useEffect } from 'react';

import { usePhase } from '@components/Orchestrator';

export default function ThoughtText({ content, author }: { content: string; author: string }) {
    const { complete } = usePhase();

    useEffect(() => complete('thought'), [complete]); // shown without an entrance, so the thought phase is complete once it has loaded in

    return (
        <div className="flex max-w-4xl flex-col gap-2">
            <h1 className="text-center text-xl sm:text-2xl md:text-3xl">{content}</h1>
            <p className="text-center text-xs opacity-50 sm:text-sm md:text-base">{author}</p>
        </div>
    );
}

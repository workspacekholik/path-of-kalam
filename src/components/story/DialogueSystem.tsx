'use client';

import { useState, useEffect } from 'react';
import { StoryStep, DialogueFrame } from '@/data/story';
import { useGameStore } from '@/store/gameStore';

interface Props {
    step: StoryStep;
    onComplete: () => void;
}

export default function DialogueSystem({ step, onComplete }: Props) {
    const [currentFrameIndex, setCurrentFrameIndex] = useState(0);
    const [displayedText, setDisplayedText] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const { playerGender } = useGameStore();

    // Filter frames just in case
    const frames = step.dialogueFrames || [];
    const currentFrame = frames[currentFrameIndex];

    // Typing effect
    useEffect(() => {
        if (!currentFrame || !currentFrame.text) return;

        setDisplayedText('');
        setIsTyping(true);

        const fullText = currentFrame.text;

        const timer = setInterval(() => {
            setDisplayedText((prev) => {
                if (prev.length < fullText.length) {
                    return prev + fullText.charAt(prev.length);
                }
                // Stop typing when done
                clearInterval(timer);
                setIsTyping(false);
                return prev;
            });
        }, 30); // Speed of typing

        return () => clearInterval(timer);
    }, [currentFrameIndex, currentFrame]);

    const handleNext = () => {
        if (isTyping && currentFrame?.text) {
            // Instant fill
            setDisplayedText(currentFrame.text);
            setIsTyping(false);
            return;
        }

        if (currentFrameIndex < frames.length - 1) {
            setCurrentFrameIndex(prev => prev + 1);
        } else {
            onComplete();
        }
    };

    if (!currentFrame) return null;

    // Speaker Color Logic
    const getSpeakerColor = (speaker: string) => {
        switch (speaker) {
            case 'Master Kalam': return 'text-amber-400';
            case 'Seeker': return 'text-blue-300';
            case 'Boss': return 'text-red-500';
            case 'Villager': return 'text-gray-300';
            default: return 'text-white';
        }
    };

    const getSpritePath = (speaker: string) => {
        const genderPath = playerGender === 'female' ? 'female' : 'male';

        // Define base map
        const map: Record<string, string> = {
            'Master Kalam': `/characters/${genderPath}/master_kalam.png`,
            'Seeker': `/characters/${genderPath}/seeker.png`,
        };

        return map[speaker];
    };

    const currentImage = getSpritePath(currentFrame.speaker);
    const isSystem = currentFrame.speaker === 'System';

    return (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm overflow-hidden" onClick={handleNext}>
            {/* Ambient Background */}
            <div className={`absolute inset-0 -z-10 bg-[url('/patterns/pattern.png')] opacity-20 ${isSystem ? 'scale-110 blur-sm' : ''} transition-all duration-1000`}></div>
            <div className="absolute inset-0 -z-10 bg-gradient-to-b from-gray-900/50 via-gray-900/80 to-black"></div>

            {/* Character Visual (Only for non-System) */}
            {!isSystem && currentImage && (
                <div
                    key={currentFrame.speaker} // Key forces re-render/animation on speaker change
                    className="absolute bottom-0 z-0 animate-in slide-in-from-bottom-10 fade-in duration-700"
                    style={{ height: '95dvh', width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'flex-end' }}
                >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={currentImage}
                        alt={currentFrame.speaker}
                        className="h-full w-auto object-contain drop-shadow-[0_0_20px_rgba(0,0,0,0.7)]"
                    />
                </div>
            )}

            {/* Dialogue Box */}
            <div
                className={`relative z-10 w-full max-w-2xl mx-4 transition-all duration-500 
                ${isSystem
                        ? 'bg-transparent border-y-2 border-amber-500/50 py-10 text-center'
                        : 'mb-8 mt-auto bg-slate-900/90 border-2 border-amber-600 rounded-xl p-6 shadow-2xl'
                    }`}
                onClick={(e) => { e.stopPropagation(); handleNext(); }}
            >

                {/* Speaker Name (Hidden for System) */}
                {!isSystem && (
                    <div className={`text-xl font-bold mb-2 ${getSpeakerColor(currentFrame.speaker)} uppercase tracking-widest bg-slate-800/50 inline-block px-3 py-1 rounded border border-white/10`}>
                        {currentFrame.speaker || '???'}
                    </div>
                )}

                {/* Text Content */}
                <p className={`text-white drop-shadow-md transition-all duration-300
                    ${isSystem
                        ? 'text-2xl md:text-3xl font-serif italic leading-relaxed text-amber-100'
                        : 'text-lg md:text-xl font-medium leading-relaxed min-h-[4rem]'
                    }`}>
                    {displayedText}
                    {/* Blinking Cursor */}
                    {isTyping && <span className="animate-pulse inline-block w-3 h-6 bg-amber-500 ml-1 align-middle"></span>}
                </p>

                {/* Hint & Button */}
                <div className={`flex items-center justify-between mt-4 ${isSystem ? 'justify-center gap-4 opacity-70' : ''}`}>
                    <div className="text-xs text-slate-400 uppercase tracking-widest animate-pulse">
                        {isTyping ? 'Menulis...' : 'Ketuk untuk lanjut ▶'}
                    </div>

                    {!isSystem && (
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                handleNext();
                            }}
                            className="pointer-events-auto px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-lg shadow-lg transform active:scale-95 transition-all text-sm"
                        >
                            {currentFrameIndex < frames.length - 1 ? 'LANJUT' : 'SELESAI'}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}

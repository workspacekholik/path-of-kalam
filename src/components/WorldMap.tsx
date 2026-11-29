'use client';

import { useGameStore, getXpForNextLevel, getTotalXpForLevel } from '@/store/gameStore';
import { useSound } from '@/hooks/useSound';
import { chapters, Chapter } from '@/data/chapters';
import { storyMissions, GRIND_DIALOGUE_STEP } from '@/data/story';
import { getQuestionCountByChapter } from '@/data/questions';
import { getMaterialByChapter, StudyMaterial } from '@/data/materials';
import { bosses, Boss } from '@/data/bosses';
import LibraryModal from './LibraryModal';
import LeaderboardModal from './LeaderboardModal';
import WordGardenModal from './WordGardenModal';
import { countDueWords } from '@/data/mufradat';
import ShopModal from './ShopModal';
import InventoryModal from './InventoryModal';
import SettingsModal from './SettingsModal';
import DialogueSystem from './story/DialogueSystem';
import TutorialHint from './TutorialHint';
import HarakatArena from './HarakatArena';
import { SwordIcon, LockIcon, CheckIcon, CoinIcon, BagIcon, TrophyIcon, SlidersIcon, BookIcon, ScrollIcon, HourglassIcon, MapIcon, CardsIcon } from './icons';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function WorldMap() {
    const { progression, playerStats, hasKitab, setLastChallengedChapter, getBossCooldownRemaining, mufradatProgress } = useGameStore();
    // Kartu mufradat yang jatuh tempo — badge di tombol Taman Kata
    const dueMufradatCount = countDueWords(mufradatProgress || {});
    const sound = useSound();
    const router = useRouter();

    // Prevent SSR/client hydration mismatch — store data comes from localStorage
    // which is not available on the server. Defer full render until client mount.
    const [isMounted, setIsMounted] = useState(false);

    // Force update for timer countdowns
    const [, setTick] = useState(0);
    useEffect(() => {
        setIsMounted(true);
        const timer = setInterval(() => setTick(t => t + 1), 1000);
        return () => clearInterval(timer);
    }, []);

    // Auto-scroll to last challenged chapter when returning to map
    useEffect(() => {
        const lastChapter = progression.lastChallengedChapter;
        if (lastChapter > 0) {
            const element = document.getElementById(`chapter-${lastChapter}`);
            if (element) {
                setTimeout(() => {
                    element.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }, 100);
            }
        }
    }, []); // Run only once on mount

    // Modals State
    const [selectedMaterial, setSelectedMaterial] = useState<StudyMaterial | null>(null);
    const [isLibraryOpen, setIsLibraryOpen] = useState(false);
    const [isShopOpen, setIsShopOpen] = useState(false);
    const [isInventoryOpen, setIsInventoryOpen] = useState(false);
    const [isWordGardenOpen, setIsWordGardenOpen] = useState(false);
    const [isLeaderboardOpen, setIsLeaderboardOpen] = useState(false);
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    // Grind guidance overlay (shown when a locked chapter is tapped)
    const [showGrind, setShowGrind] = useState(false);
    // Harakat typing practice overlay (opened from a Kitab, chapters 12-14)
    const [harakatPracticeChapter, setHarakatPracticeChapter] = useState<number | null>(null);
    // Locked-kitab notice (replaces the native alert())
    const [lockedKitabNotice, setLockedKitabNotice] = useState<number | null>(null);
    // One-time tutorial hint (Tas & Toko) — shown on the map after tut_01
    // is done, until dismissed. Kept out of the dialogue system on purpose:
    // Master Kalam must never explain UI buttons.
    const [showTutorialHint, setShowTutorialHint] = useState(false);
    useEffect(() => {
        try {
            if (progression.completedMissions.includes('tut_01') && !localStorage.getItem('pok_tutorial_hint_seen')) {
                setShowTutorialHint(true);
            }
        } catch {
            // localStorage unavailable — hint simply never shows
        }
    }, [progression.completedMissions]);

    const dismissTutorialHint = () => {
        try { localStorage.setItem('pok_tutorial_hint_seen', '1'); } catch {
            // ignore — hint just reappears next visit
        }
        setShowTutorialHint(false);
    };

    const handleOpenLibrary = (chapterId: number) => {
        const material = getMaterialByChapter(chapterId);
        if (material) {
            sound.playClick();
            // Check if player has unlocked this Kitab
            if (!hasKitab(chapterId)) {
                // Show hint - Kitab is locked (proper dialog instead of alert())
                setLockedKitabNotice(chapterId);
                return;
            }
            setSelectedMaterial(material);
            setIsLibraryOpen(true);
        }
    };

    // Material of the currently locked kitab (for the notice dialog)
    const lockedKitabMaterial = lockedKitabNotice !== null ? getMaterialByChapter(lockedKitabNotice) : undefined;

    const isChapterUnlocked = (chapter: Chapter): boolean => {
        // Chapter 1 is always accessible (starting point)
        if (chapter.id === 1) return true;
        // Otherwise must be explicitly unlocked via story/boss progression
        return progression.unlockedChapters.includes(chapter.id);
    };

    if (!isMounted) {
        return (
            <div className="min-h-dvh flex items-center justify-center"
                style={{ background: 'linear-gradient(to bottom, #F5E6C8, #E8D4A8)' }}>
                <div className="flex flex-col items-center gap-3 animate-pulse text-amber-800">
                    <MapIcon className="w-12 h-12" />
                    <p className="font-bold text-lg">Memuat Peta...</p>
                </div>
            </div>
        );
    }

    return (
        <div
            className="min-h-dvh p-4 pb-safe relative overflow-hidden"
            style={{
                background: 'linear-gradient(to bottom, #F5E6C8, #E8D4A8)',
            }}
        >
            {/* Subtle geometric pattern background */}
            <div className="absolute inset-0 bg-[url('/patterns/pattern.png')] bg-repeat opacity-[0.07] pointer-events-none z-0"></div>

            {/* Sticky Header Bar — stays on top while scrolling (fixed broke
                on some mobile browsers, letting map content slide over it) */}
            <div className="sticky top-0 left-0 w-full z-50 px-2 sm:px-4 py-3 pointer-events-none"
                style={{
                    paddingTop: 'max(0.75rem, var(--safe-top))',
                    paddingLeft: 'max(0.5rem, var(--safe-left))',
                    paddingRight: 'max(0.5rem, var(--safe-right))'
                }}>
                <div className="w-full max-w-5xl mx-auto bg-amber-950/90 backdrop-blur-md text-amber-50 rounded-2xl px-2 sm:px-3 py-2 shadow-2xl border border-amber-700/50 flex flex-wrap items-center justify-between gap-x-2 gap-y-2 pointer-events-auto">
                    {/* LEFT: Stats & Level */}
                    <div className="flex items-center gap-2 sm:gap-4 shrink-0">
                        {/* Level Badge */}
                        <div className="relative group cursor-help shrink-0">
                            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-amber-500 to-amber-700 rounded-lg rotate-45 border border-white shadow-lg flex items-center justify-center z-10">
                                <span className="-rotate-45 font-bold text-sm sm:text-lg font-outfit text-white">{playerStats.level}</span>
                            </div>
                            <div className="absolute -bottom-1 -right-1 text-[6px] sm:text-[8px] font-bold bg-black/80 px-1 rounded text-amber-400 border border-amber-500/50 z-20">LVL</div>
                        </div>

                        {/* Bars Group */}
                        <div className="flex flex-col gap-0.5 sm:gap-1">
                            {/* XP */}
                            {(() => {
                                const currentLevelXp = getTotalXpForLevel(playerStats.level);
                                const nextLevelXp = getXpForNextLevel(playerStats.level);
                                const xpProgress = playerStats.xp - currentLevelXp;
                                return (
                                    <div className="flex items-center gap-1 sm:gap-2" title="Experience Points">
                                        <span className="text-green-400 text-[10px] sm:text-xs font-bold">XP</span>
                                        <div className="relative w-16 sm:w-24 md:w-32 h-3 sm:h-4 bg-gray-900 rounded-full overflow-hidden border border-gray-700">
                                            <div className="h-full bg-gradient-to-r from-green-600 to-green-400" style={{ width: `${(xpProgress / nextLevelXp) * 100}%` }}></div>
                                            <span className="absolute inset-0 flex items-center justify-center text-[8px] sm:text-[9px] font-bold text-white drop-shadow-md leading-none">
                                                {xpProgress} / {nextLevelXp}
                                            </span>
                                        </div>
                                    </div>
                                );
                            })()}
                        </div>
                    </div>

                    {/* CENTER: Title (Desktop Only) */}
                    <h1 className="hidden md:block text-2xl font-bold font-arabic text-amber-200 drop-shadow-md absolute left-1/2 -translate-x-1/2 pointer-events-none">
                        خريطة التعلم
                    </h1>

                    {/* RIGHT: Actions & Currency — ml-auto keeps it right-aligned
                        when the header wraps to two rows on narrow phones */}
                    <div className="flex items-center gap-2 sm:gap-3 ml-auto">
                        {/* Gold Pill */}
                        <div
                            onClick={() => {
                                sound.playClick();
                                setIsShopOpen(true);
                            }}
                            className="flex items-center gap-1.5 bg-black/40 hover:bg-black/60 px-2 sm:px-3 py-1 rounded-full border border-amber-700/50 transition-colors group cursor-pointer"
                        >
                            <span className="text-amber-400"><CoinIcon className="w-5 h-5" /></span>
                            <span className="font-bold font-outfit text-yellow-500 text-xs sm:text-sm">{playerStats.gold}</span>
                        </div>

                        <div className="h-8 w-px bg-amber-800 mx-1 hidden sm:block"></div>

                        {/* Taman Kata (Mufradat + SRS) */}
                        <button
                            onClick={() => {
                                sound.playClick();
                                setIsWordGardenOpen(true);
                            }}
                            className="relative w-9 h-9 sm:w-10 sm:h-10 bg-green-700 hover:bg-green-600 rounded-full border border-green-500 shadow-md flex items-center justify-center transition-all hover:scale-105 text-green-100"
                            title="Taman Kata"
                        >
                            <CardsIcon className="w-5 h-5" />
                            {dueMufradatCount > 0 && (
                                <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 bg-red-600 text-white text-[10px] font-bold rounded-full border border-white flex items-center justify-center">
                                    {dueMufradatCount > 99 ? '99+' : dueMufradatCount}
                                </span>
                            )}
                        </button>

                        {/* Inventory */}
                        <button
                            onClick={() => {
                                sound.playClick();
                                setIsInventoryOpen(true);
                            }}
                            className="w-9 h-9 sm:w-10 sm:h-10 bg-amber-800 hover:bg-amber-700 rounded-full border border-amber-600 shadow-md flex items-center justify-center transition-all hover:scale-105 text-amber-100"
                            title="Inventory"
                        >
                            <BagIcon className="w-5 h-5" />
                        </button>

                        {/* Leaderboard Pesantren (tombol Trophy).
                            Achievements tetap bisa dibuka lewat tautan di
                            dalam modal leaderboard. */}
                        <button
                            onClick={() => {
                                sound.playClick();
                                setIsLeaderboardOpen(true);
                            }}
                            className="w-9 h-9 sm:w-10 sm:h-10 bg-yellow-600 hover:bg-yellow-500 rounded-full border border-yellow-400 shadow-md flex items-center justify-center transition-all hover:scale-105 text-yellow-100"
                            title="Leaderboard Pesantren"
                        >
                            <TrophyIcon className="w-5 h-5" />
                        </button>

                        {/* Settings */}
                        <button
                            onClick={() => {
                                sound.playClick();
                                setIsSettingsOpen(true);
                            }}
                            className="w-9 h-9 sm:w-10 sm:h-10 bg-gray-700 hover:bg-gray-600 rounded-full border border-gray-500 shadow-md flex items-center justify-center transition-all hover:scale-105 text-gray-200"
                            title="Settings"
                        >
                            <SlidersIcon className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Adventure Map Container — header is sticky now, so it already
                reserves its own space; only a small gap is needed */}
            <div className="relative max-w-4xl mx-auto mb-20 animate-slide-up pt-6" style={{ animationDelay: '0.1s' }}>

                {/* SVG Path Layer */}
                <svg className="absolute top-0 left-0 w-full h-full pointer-events-none z-0" style={{ minHeight: '1500px' }}>
                    <line x1="50%" y1="100" x2="50%" y2="95%" stroke="#D97706" strokeWidth="4" strokeDasharray="10 10" opacity="0.3" />
                </svg>

                {/* Phase 0: Tutorial */}
                <div className="mb-12 relative z-10 flex flex-col items-center gap-12">
                    {/* Tutorial Node */}
                    {chapters.filter(c => c.id === 0).map((chapter, idx) => (
                        <MapNode
                            key={chapter.id}
                            chapter={chapter}
                            isUnlocked={isChapterUnlocked(chapter)}
                            isCompleted={progression.unlockedChapters.includes(chapter.id + 1)}
                            onSelect={() => {
                                sound.playClick();
                                router.push(`/battle/${chapter.id}`);
                            }}
                            onOpenLibrary={() => handleOpenLibrary(chapter.id)}
                            hasKitab={hasKitab(chapter.id)}
                            onLockedTap={() => { sound.playClick(); setShowGrind(true); }}
                            index={idx}
                            isRight={false}
                        />
                    ))}

                    {/* Tutorial Boss (Doppelganger) */}
                    {bosses.filter(b => b.requiredChapterId === 0).map(boss => {
                        const isTutorialMissionDone = progression.completedMissions.includes('tut_01');

                        return (
                            <BossNode
                                key={boss.id}
                                boss={boss}
                                // Unlock Boss ONLY if Tutorial Mission is Done AND Tutorial Chapter was accessible
                                isUnlocked={isTutorialMissionDone && progression.unlockedChapters.includes(0)}
                                isCompleted={progression.completedBattles.includes(boss.id)}
                                onSelect={() => sound.playBattleStart()}
                                cooldownRemaining={getBossCooldownRemaining(boss.id)}
                            />
                        )
                    })}
                </div>

                {/* Phase 1: Sorof (Morfologi) */}
                <div className="mb-12 relative z-10">
                    <div className="flex justify-center mb-8">
                        <div className="bg-amber-100/90 backdrop-blur-md px-6 py-2 rounded-full border-2 border-amber-300 shadow-lg flex items-center gap-2">
                            <span className="text-amber-700"><ScrollIcon className="w-6 h-6" /></span>
                            <h2 className="text-xl font-bold text-amber-900 font-sans">Phase 1: Sorof</h2>
                        </div>
                    </div>

                    <div className="flex flex-col gap-12 items-center">
                        {chapters.filter(c => c.phase === 'sorof' && c.id !== 0).map((chapter, idx) => (
                            <MapNode
                                key={chapter.id}
                                chapter={chapter}
                                isUnlocked={isChapterUnlocked(chapter)}
                                isCompleted={progression.unlockedChapters.includes(chapter.id + 1)}
                                onSelect={() => {
                                    sound.playClick();
                                    setLastChallengedChapter(chapter.id);
                                    router.push(`/battle/${chapter.id}`);
                                }}
                                onOpenLibrary={() => handleOpenLibrary(chapter.id)}
                            hasKitab={hasKitab(chapter.id)}
                                onLockedTap={() => { sound.playClick(); setShowGrind(true); }}
                                index={idx}
                                isRight={idx % 2 === 0}
                            />
                        ))}

                        {/* Boss Phase 1 */}
                        {bosses.filter(b => b.phase === 'sorof' && b.id !== 'doppelganger').map(boss => {
                            const chapterMission = storyMissions.find(m => m.chapterId === boss.requiredChapterId);
                            const isChapterDone = chapterMission ? progression.completedMissions.includes(chapterMission.id) : false;

                            // Boss gate: only after the chapter's story mission is done.
                            // No level bypass — reaching a boss early used to let
                            // players skip chapters and open stages without a boss win.
                            return (
                                <BossNode
                                    key={boss.id}
                                    boss={boss}
                                    // Unlock if: chapter unlocked AND its story mission done
                                    isUnlocked={progression.unlockedChapters.includes(boss.requiredChapterId) && isChapterDone}
                                    isCompleted={progression.completedBattles.includes(boss.id)}
                                    onSelect={() => sound.playBattleStart()}
                                    cooldownRemaining={getBossCooldownRemaining(boss.id)}
                                />
                            )
                        })}
                    </div>
                </div>

                {/* Phase 2: Nahwu (Sintaksis) */}
                <div className="mb-8 relative z-10">
                    <div className="flex justify-center mb-8 mt-12">
                        <div className="bg-amber-100/90 backdrop-blur-md px-6 py-2 rounded-full border-2 border-amber-300 shadow-lg flex items-center gap-2">
                            <span className="text-amber-700"><BookIcon className="w-6 h-6" /></span>
                            <h2 className="text-xl font-bold text-amber-900 font-sans">Phase 2: Nahwu</h2>
                        </div>
                    </div>

                    <div className="flex flex-col gap-12 items-center">
                        {/* Basic Nahwu Nodes */}
                        {chapters.filter(c => c.phase === 'nahwu' && c.id < 12).map((chapter, idx) => (
                            <MapNode
                                key={chapter.id}
                                chapter={chapter}
                                isUnlocked={isChapterUnlocked(chapter)}
                                isCompleted={progression.unlockedChapters.includes(chapter.id + 1)}
                                onSelect={() => {
                                    sound.playClick();
                                    router.push(`/battle/${chapter.id}`);
                                }}
                                onOpenLibrary={() => handleOpenLibrary(chapter.id)}
                            hasKitab={hasKitab(chapter.id)}
                                onLockedTap={() => { sound.playClick(); setShowGrind(true); }}
                                index={idx}
                                isRight={idx % 2 === 0}
                            />
                        ))}

                        {/* Boss Nahwu Dasar (Ch 4-10) */}
                        {bosses.filter(b => b.phase === 'nahwu' && b.requiredChapterId >= 4 && b.requiredChapterId <= 10).map(boss => {
                            const chapterMission = storyMissions.find(m => m.chapterId === boss.requiredChapterId);
                            const isChapterDone = chapterMission ? progression.completedMissions.includes(chapterMission.id) : false;

                            // Boss gate: only after the chapter's story mission is done.
                            // No level bypass — reaching a boss early used to let
                            // players skip chapters and open stages without a boss win.
                            return (
                                <BossNode
                                    key={boss.id}
                                    boss={boss}
                                    // Unlock if: chapter unlocked AND its story mission done
                                    isUnlocked={progression.unlockedChapters.includes(boss.requiredChapterId) && isChapterDone}
                                    isCompleted={progression.completedBattles.includes(boss.id)}
                                    onSelect={() => sound.playBattleStart()}
                                    cooldownRemaining={getBossCooldownRemaining(boss.id)}
                                />
                            )
                        })}

                        {/* GATEKEEPER BOSS */}
                        {bosses.filter(b => b.id === 'boss_nahwu').map(boss => {
                            const chapterMission = storyMissions.find(m => m.chapterId === boss.requiredChapterId);
                            const isChapterDone = chapterMission ? progression.completedMissions.includes(chapterMission.id) : false;

                            // Boss gate: only after the chapter's story mission is done.
                            // No level bypass — reaching a boss early used to let
                            // players skip chapters and open stages without a boss win.
                            return (
                                <BossNode
                                    key={boss.id}
                                    boss={boss}
                                    isUnlocked={progression.unlockedChapters.includes(boss.requiredChapterId) && isChapterDone}
                                    isCompleted={progression.completedBattles.includes(boss.id)}
                                    onSelect={() => sound.playBattleStart()}
                                    cooldownRemaining={getBossCooldownRemaining(boss.id)}
                                    isGatekeeper
                                />
                            )
                        })}

                        {/* Advanced Nahwu */}
                        {chapters.filter(c => c.phase === 'nahwu' && c.id >= 12).map((chapter, idx) => (
                            <MapNode
                                key={chapter.id}
                                chapter={chapter}
                                isUnlocked={isChapterUnlocked(chapter)}
                                isCompleted={progression.unlockedChapters.includes(chapter.id + 1)}
                                onSelect={() => {
                                    sound.playClick();
                                    router.push(`/battle/${chapter.id}`);
                                }}
                                onOpenLibrary={() => handleOpenLibrary(chapter.id)}
                            hasKitab={hasKitab(chapter.id)}
                                onLockedTap={() => { sound.playClick(); setShowGrind(true); }}
                                index={idx + 10}
                                isRight={idx % 2 === 0}
                            />
                        ))}

                        {/* Boss Nahwu Lanjut (Ch 12-13) */}
                        {bosses.filter(b => b.phase === 'nahwu' && b.requiredChapterId >= 12 && b.requiredChapterId <= 13).map(boss => {
                            const chapterMission = storyMissions.find(m => m.chapterId === boss.requiredChapterId);
                            const isChapterDone = chapterMission ? progression.completedMissions.includes(chapterMission.id) : false;

                            // Boss gate: only after the chapter's story mission is done.
                            // No level bypass — reaching a boss early used to let
                            // players skip chapters and open stages without a boss win.
                            return (
                                <BossNode
                                    key={boss.id}
                                    boss={boss}
                                    // Unlock if: chapter unlocked AND its story mission done
                                    isUnlocked={progression.unlockedChapters.includes(boss.requiredChapterId) && isChapterDone}
                                    isCompleted={progression.completedBattles.includes(boss.id)}
                                    onSelect={() => sound.playBattleStart()}
                                    cooldownRemaining={getBossCooldownRemaining(boss.id)}
                                />
                            )
                        })}

                        {/* FINAL BOSS */}
                        {bosses.filter(b => b.id === 'boss_awamil').map(boss => {
                            const chapterMission = storyMissions.find(m => m.chapterId === boss.requiredChapterId);
                            const isChapterDone = chapterMission ? progression.completedMissions.includes(chapterMission.id) : false;

                            // Boss gate: only after the chapter's story mission is done.
                            // No level bypass — reaching a boss early used to let
                            // players skip chapters and open stages without a boss win.
                            return (
                                <BossNode
                                    key={boss.id}
                                    boss={boss}
                                    isUnlocked={progression.unlockedChapters.includes(boss.requiredChapterId) && isChapterDone}
                                    isCompleted={progression.completedBattles.includes(boss.id)}
                                    onSelect={() => sound.playBattleStart()}
                                    cooldownRemaining={getBossCooldownRemaining(boss.id)}
                                    isFinal
                                />
                            )
                        })}
                    </div>
                </div>
            </div>

            {/* Back to Home */}
            <div className="text-center pt-4 relative z-10 animate-slide-up" style={{ animationDelay: '0.3s' }}>
                <Link
                    href="/"
                    onClick={() => sound.playClick()}
                    className="text-amber-600 hover:text-amber-800 underline font-medium transition-colors"
                >
                    ← Kembali ke Menu Utama
                </Link>
            </div>

            {/* Library Modal */}
            {
                selectedMaterial && (
                    <LibraryModal
                        isOpen={isLibraryOpen}
                        onClose={() => setIsLibraryOpen(false)}
                        material={selectedMaterial}
                        onPracticeHarakat={(chapterId) => {
                            setIsLibraryOpen(false);
                            setSelectedMaterial(null);
                            setHarakatPracticeChapter(chapterId);
                        }}
                    />
                )
            }

            {/* Shop Modal */}
            <ShopModal isOpen={isShopOpen} onClose={() => setIsShopOpen(false)} />

            {/* Inventory Modal */}
            <InventoryModal isOpen={isInventoryOpen} onClose={() => setIsInventoryOpen(false)} />

            {/* Taman Kata (Mufradat + SRS) */}
            <WordGardenModal isOpen={isWordGardenOpen} onClose={() => setIsWordGardenOpen(false)} />

            {/* Leaderboard Pesantren */}
            <LeaderboardModal isOpen={isLeaderboardOpen} onClose={() => setIsLeaderboardOpen(false)} />

            {/* Settings Modal */}
            <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />

            {/* Locked-kitab notice (replaces the native alert()) */}
            {lockedKitabNotice !== null && (
                <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" onClick={() => setLockedKitabNotice(null)}>
                    <div className="bg-[#FFFBF0] rounded-2xl w-full max-w-sm p-6 text-center shadow-2xl border-4 border-amber-800" onClick={(e) => e.stopPropagation()}>
                        <div className="flex justify-center mb-3 text-amber-700"><LockIcon className="w-10 h-10" /></div>
                        <h3 className="text-xl font-bold text-amber-900 mb-2">Kitab Ini Terkunci</h3>
                        <p className="text-sm text-gray-600 mb-4">
                            {lockedKitabNotice === 1 ? (
                                <>{lockedKitabMaterial?.title ?? 'Kitab Dhamir'} adalah hadiah misi tutorial — selesaikan misi di Chapter 0 (Gerbang Hikmah). Kitab ini juga bisa jatuh dari pertempuran di Chapter 0 (peluang 20% tiap kemenangan).</>
                            ) : (
                                <>{lockedKitabMaterial?.title ?? `Kitab Chapter ${lockedKitabNotice}`} dapat diperoleh dari pertempuran di Chapter {lockedKitabNotice - 1} — setiap kemenangan punya peluang 20% menjatuhkannya sebagai hadiah. Teruslah bertempur sampai dapat!</>
                            )}
                        </p>
                        <button
                            onClick={() => setLockedKitabNotice(null)}
                            className="bg-amber-800 text-amber-50 px-6 py-2 rounded-lg font-bold hover:bg-amber-900 transition-colors shadow-lg active:scale-95"
                        >
                            Mengerti
                        </button>
                    </div>
                </div>
            )}

            {/* Tutorial hint (Tas & Toko) — one-time banner on the map, outside dialogue */}
            {showTutorialHint && (
                <TutorialHint
                    onOpenInventory={() => { sound.playClick(); dismissTutorialHint(); setIsInventoryOpen(true); }}
                    onOpenShop={() => { sound.playClick(); dismissTutorialHint(); setIsShopOpen(true); }}
                    onDismiss={dismissTutorialHint}
                />
            )}

            {/* Grind guidance (locked chapter tapped) */}
            {showGrind && (
                <DialogueSystem step={GRIND_DIALOGUE_STEP} onComplete={() => setShowGrind(false)} />
            )}

            {/* Harakat typing practice (from a Kitab) */}
            {harakatPracticeChapter !== null && (
                <div className="fixed inset-0 z-[60]">
                    <HarakatArena
                        chapterId={harakatPracticeChapter}
                        onComplete={() => setHarakatPracticeChapter(null)}
                    />
                </div>
            )}
        </div >
    );
}

interface MapNodeProps {
    chapter: Chapter;
    isUnlocked: boolean;
    isCompleted: boolean;
    onSelect: () => void;
    onOpenLibrary: () => void;
    index: number;
    isRight?: boolean;
    onLockedTap?: () => void; // Shown when a locked node is tapped (grind guidance)
    hasKitab: boolean; // Whether the player already owns this chapter's Kitab
}

function MapNode({ chapter, isUnlocked, isCompleted, onSelect, onOpenLibrary, index, isRight = false, onLockedTap, hasKitab }: MapNodeProps) {
    const questionCount = getQuestionCountByChapter(chapter.id);
    const hasMaterial = !!getMaterialByChapter(chapter.id);

    return (
        <div id={`chapter-${chapter.id}`} className={`relative flex items-center ${isRight ? 'flex-row-reverse' : 'flex-row'} gap-4 w-full md:w-[80%]`}>
            {/* The Node Dot */}
            <div className={`relative z-20 w-16 h-16 rounded-full flex items-center justify-center border-4 shadow-xl transition-transform hover:scale-110 cursor-pointer
                ${isUnlocked ? (isCompleted ? 'bg-green-500 border-white' : 'bg-amber-500 border-white animate-pulse') : 'bg-gray-400 border-gray-600'}
            `} onClick={isUnlocked ? onSelect : onLockedTap}>
                <div className="text-white flex items-center justify-center">
                    {isCompleted ? <CheckIcon className="w-7 h-7" /> : isUnlocked ? <SwordIcon className="w-7 h-7" /> : <LockIcon className="w-6 h-6" />}
                </div>
            </div>

            {/* The Card */}
            <div className={`flex-1 bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-amber-200 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl
                ${isUnlocked ? 'opacity-100' : 'opacity-60 grayscale'}
            `}>
                <div className="flex justify-between items-start gap-2 mb-2">
                    <div className="min-w-0 flex-1">
                        <h3 className="font-bold text-lg text-amber-900 font-sans leading-snug">{chapter.name}</h3>
                        <p className="text-lg sm:text-xl font-arabic text-amber-700 font-bold leading-relaxed" dir="rtl">{chapter.nameAr}</p>
                    </div>
                    {(isUnlocked || hasMaterial) && (
                        <div className="flex gap-1 shrink-0">
                            {isUnlocked && (
                                <button onClick={onSelect} className="bg-amber-500 text-white p-2 rounded-lg hover:bg-amber-600 shadow-sm flex items-center justify-center" title="Battle"><SwordIcon className="w-5 h-5" /></button>
                            )}
                            {hasMaterial && (
                                <button onClick={(e) => { e.stopPropagation(); onOpenLibrary(); }} className={`${hasKitab ? 'bg-blue-500 hover:bg-blue-600' : 'bg-gray-400 hover:bg-gray-500'} text-white p-2 rounded-lg shadow-sm flex items-center justify-center`} title={hasKitab ? 'Kitab' : 'Kitab Terkunci — ketuk untuk petunjuk'}>
                                    {hasKitab ? <BookIcon className="w-5 h-5" /> : <LockIcon className="w-5 h-5" />}
                                </button>
                            )}
                        </div>
                    )}
                </div>
                <p className="text-sm text-gray-600 mb-2 line-clamp-2">{chapter.description}</p>
                {isUnlocked ? (
                    <div className="flex gap-2 text-xs font-medium text-gray-500">
                        <span className="bg-amber-100 px-2 py-1 rounded">Lv.{chapter.requiredLevel}</span>
                        <span className="bg-blue-100 px-2 py-1 rounded">{questionCount} Soal</span>
                    </div>
                ) : (
                    <div className="mt-2 p-2 bg-gray-100 rounded-lg border border-gray-300 flex items-center gap-2">
                        <span className="text-gray-500"><LockIcon className="w-4 h-4" /></span>
                        <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">
                            Terbuka pada Level {chapter.requiredLevel}
                        </span>
                    </div>
                )}
            </div>
        </div>
    );
}

interface BossNodeProps {
    boss: Boss;
    isUnlocked: boolean;
    isCompleted: boolean;
    onSelect: () => void;
    isGatekeeper?: boolean;
    isFinal?: boolean;
    cooldownRemaining?: number;
}

function BossNode({ boss, isUnlocked, isCompleted, onSelect, isGatekeeper, isFinal, cooldownRemaining }: BossNodeProps) {
    const isCooldown = (cooldownRemaining || 0) > 0;

    const formatTime = (ms: number) => {
        const h = Math.floor(ms / 3600000);
        const m = Math.floor((ms % 3600000) / 60000);
        const s = Math.floor((ms % 60000) / 1000);
        return `${h}j ${m}m ${s}dtk`;
    };

    return (
        <div id={`boss-${boss.id}`} className="relative z-20 w-full md:w-[60%] animate-float">
            <Link href={isUnlocked && !isCooldown ? `/boss/${boss.id}` : '#'} onClick={isUnlocked && !isCooldown ? onSelect : undefined}>
                <div className={`relative bg-gradient-to-br from-red-900 to-red-800 rounded-2xl p-1 border-4 ${isUnlocked ? 'border-red-500 shadow-[0_0_30px_rgba(220,38,38,0.5)]' : 'border-gray-600 opacity-80 grayscale'} overflow-hidden group ${isCooldown ? 'cursor-not-allowed opacity-90' : ''}`}>
                    <div className="bg-black/40 absolute inset-0 z-0"></div>
                    <div className="relative z-10 p-6 flex flex-col items-center text-center text-white">
                        <div className={`w-24 h-24 rounded-full border-4 border-red-400 overflow-hidden mb-4 bg-white shadow-lg group-hover:scale-110 transition-transform duration-500 ${isCooldown ? 'grayscale opacity-70' : ''}`}>
                            <img src={boss.image} alt={boss.name} className="w-full h-full object-cover" />
                        </div>
                        <h3 className="text-2xl font-bold text-red-100 mb-1 font-sans">{boss.name}</h3>
                        <p className="text-xl font-arabic text-red-300 mb-3" dir="rtl">{boss.nameAr}</p>

                        {isUnlocked ? (
                            <div className="flex gap-3 text-sm">
                                <span className="bg-red-950/50 px-3 py-1 rounded-full border border-red-700">HP {boss.hp}</span>
                                <span className="bg-yellow-900/50 px-3 py-1 rounded-full border border-yellow-700">Reward: {boss.goldReward}G</span>
                            </div>
                        ) : (
                            <div className="bg-black/50 p-2 rounded-lg border border-gray-600 backdrop-blur-sm">
                                <p className="text-sm font-bold text-gray-300 flex items-center justify-center gap-2"><LockIcon className="w-4 h-4" /> TERKUNCI</p>
                                <p className="text-xs text-gray-400">Selesaikan Chapter {boss.requiredChapterId}</p>
                            </div>
                        )}

                        {isUnlocked && (isCooldown ? (
                            <div className="mt-4 bg-black/60 border border-red-500/60 text-red-200 px-5 py-2 rounded-lg font-bold flex items-center gap-2">
                                <HourglassIcon className="w-5 h-5" />
                                SEDANG REHAT · <span className="font-mono">{formatTime(cooldownRemaining!)}</span>
                            </div>
                        ) : (
                            <div className="mt-4 bg-red-600 hover:bg-red-500 text-white px-6 py-2 rounded-lg font-bold shadow-lg transition-transform active:scale-95">BOSS BATTLE</div>
                        ))}
                    </div>
                </div>
            </Link>
        </div>
    );
}

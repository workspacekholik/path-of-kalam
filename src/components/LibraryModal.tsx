'use client';

import { useEffect, useState } from 'react';
import { StudyMaterial } from '@/data/materials';
import { getQiraahByChapter } from '@/data/qiraah';
import { useGameStore } from '@/store/gameStore';
import { useSound } from '@/hooks/useSound';
import { BookIcon } from './icons';
import AudioButton from './AudioButton';

interface LibraryModalProps {
    isOpen: boolean;
    onClose: () => void;
    material: StudyMaterial;
    onPracticeHarakat?: (chapterId: number) => void; // Opens the harakat typing practice for this chapter
}

// Chapters that have harakat typing questions (50 each)
const HARAKAT_PRACTICE_CHAPTERS = [12, 13, 14];

export default function LibraryModal({ isOpen, onClose, material, onPracticeHarakat }: LibraryModalProps) {
    const sound = useSound();
    const gainXP = useGameStore((state) => state.gainXP);

    // Fase 5 D2 — Qira'ah: jawaban soal pemahaman di modal ini.
    // selectedAnswers: soal id -> opsi yang terakhir dipilih.
    // xpAwarded: soal id -> true bila sudah dijawab benar (XP +10 sekali saja).
    const [showMeanings, setShowMeanings] = useState(true);
    const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
    const [xpAwarded, setXpAwarded] = useState<Record<string, boolean>>({});

    // Reset jawaban tiap kali kitab chapter lain dibuka (komponen tidak remount).
    useEffect(() => {
        setShowMeanings(true);
        setSelectedAnswers({});
        setXpAwarded({});
    }, [material.chapterId]);

    if (!isOpen) return null;

    const qiraah = getQiraahByChapter(material.chapterId);

    const handleAnswer = (questionId: string, option: string, isCorrect: boolean) => {
        if (xpAwarded[questionId]) return; // sudah benar — terkunci, XP tidak dobel
        if (isCorrect) {
            sound.playCorrect();
            gainXP(10);
            setXpAwarded((prev) => ({ ...prev, [questionId]: true }));
        } else {
            sound.playWrong();
        }
        setSelectedAnswers((prev) => ({ ...prev, [questionId]: option }));
    };

    const hasHarakatPractice = HARAKAT_PRACTICE_CHAPTERS.includes(material.chapterId);

    // Helper to render text with bold parsing — plain bold, no highlight,
    // so the Kitab reads like an ordinary book.
    const renderRichText = (text: string) => {
        if (!text) return null;
        const parts = text.split(/(\*\*.*?\*\*)/g);
        return parts.map((part, i) => {
            if (part.startsWith('**') && part.endsWith('**')) {
                return <strong key={i} className="font-extrabold text-amber-950">{part.slice(2, -2)}</strong>;
            }
            return <span key={i}>{part}</span>;
        });
    };

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in p-4">
            <div className="bg-[#FFFBF0] rounded-2xl w-full max-w-2xl max-h-[80vh] overflow-hidden shadow-2xl border-4 border-amber-800 animate-slide-up relative">

                {/* Header */}
                <div className="bg-amber-800 p-4 flex justify-between items-center text-amber-50">
                    <h2 className="text-xl font-bold flex items-center gap-2">
                        <BookIcon className="w-6 h-6" /> Kitab Al-Kalam
                    </h2>
                    <button
                        onClick={() => {
                            sound.playClick();
                            onClose();
                        }}
                        className="hover:bg-amber-700 p-2 rounded-full transition-colors"
                    >
                        ✕
                    </button>
                </div>

                {/* Content Scroll Area */}
                <div className="p-8 overflow-y-auto max-h-[calc(80vh-80px)] font-serif leading-relaxed text-lg bg-yellow-50/50">
                    <h3 className="text-3xl font-bold text-amber-900 mb-6 font-sans border-b-2 border-amber-200 pb-3">{material.title}</h3>

                    {material.description && (
                        <p className="text-amber-800 italic mb-8">
                            {renderRichText(material.description)}
                        </p>
                    )}

                    {/* Render Table Content */}
                    {material.type === 'table' && Array.isArray(material.content) && (
                        <div className="overflow-x-auto mb-6">
                            <table className="w-full border-collapse shadow-sm rounded-lg overflow-hidden">
                                <thead>
                                    <tr className="bg-amber-800 text-amber-50">
                                        <th className="p-4 text-right font-arabic text-xl border-b border-amber-700">Arab</th>
                                        <th className="p-4 text-left border-b border-amber-700">Arti / Latin</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {(material.content as any[]).map((row, idx) => (
                                        <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-amber-50/50'}>
                                            <td className="p-4 text-right text-2xl font-arabic font-bold text-amber-900 border-b border-amber-100 w-1/3">
                                                {row.arab}
                                            </td>
                                            <td className="p-4 text-left border-b border-amber-100">
                                                {row.latin && <div className="font-bold text-amber-800 mb-1">{renderRichText(row.latin)}</div>}
                                                <div className="text-gray-700">{renderRichText(row.arti)}</div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {/* Render List Content as plain book prose: headings,
                        flowing justified paragraphs, and indented table rows —
                        no bullet marker on every line. */}
                    {material.type === 'list' && Array.isArray(material.content) && (
                        <div className="space-y-4">
                            {(material.content as string[]).map((item, idx) => {
                                const line = item.trim();
                                if (line === '') return <div key={idx} className="h-2" />;
                                // A line that is entirely bold is a section heading.
                                if (/^\*\*.+\*\*$/.test(line)) {
                                    return <h4 key={idx} className="text-xl font-bold text-amber-900 mt-6 mb-1 font-sans">{renderRichText(item)}</h4>;
                                }
                                // '- ...' or '1. ...' rows are table/list rows:
                                // indented, tightly spaced, no marker.
                                if (line.startsWith('- ') || /^\d+\.\s/.test(line)) {
                                    const text = line.startsWith('- ') ? item.slice(item.indexOf('- ') + 2) : item;
                                    return <p key={idx} className="text-gray-800 pl-6 -mt-2 leading-relaxed">{renderRichText(text)}</p>;
                                }
                                return <p key={idx} className="text-gray-800 leading-relaxed text-justify">{renderRichText(item)}</p>;
                            })}
                        </div>
                    )}

                    {/* Text Content */}
                    {material.type === 'text' && typeof material.content === 'string' && (
                        <div className="prose prose-amber max-w-none text-gray-800">
                            {renderRichText(material.content)}
                        </div>
                    )}

                    {/* Bacaan (Qira'ah) — Fase 5 D2: teks + soal pemahaman.
                        Teks Arab ditampilkan apa adanya (tanpa tambah/hapus harakat). */}
                    {qiraah && (
                        <div className="mt-12 pt-8 border-t-2 border-amber-200">
                            <h4 className="text-2xl font-bold text-amber-900 mb-1 font-sans">Bacaan</h4>
                            <p className="text-amber-800 italic mb-6">
                                Baca teks di bawah ini, lalu jawab soal pemahamannya. Jawaban benar: +10 XP.
                            </p>

                            <h5 className="text-xl font-bold text-amber-900 font-sans">{qiraah.title}</h5>
                            <p className="text-right font-arabic text-2xl text-amber-900 mb-4">{qiraah.titleAr}</p>

                            <button
                                onClick={() => {
                                    sound.playClick();
                                    setShowMeanings((prev) => !prev);
                                }}
                                className="mb-6 text-sm font-sans font-bold text-amber-700 underline hover:text-amber-900"
                            >
                                {showMeanings ? 'Sembunyikan Arti' : 'Tampilkan Arti'}
                            </button>

                            <div className="space-y-5 mb-10">
                                {qiraah.lines.map((line, idx) => (
                                    <div key={idx}>
                                        <div className="flex items-start gap-3">
                                            {/* Fase 5 D3: tombol putar audio per baris.
                                                AudioButton menyembunyikan dirinya bila file mp3 tidak ada. */}
                                            <AudioButton
                                                src={`/audio/qiraah_${qiraah.id}_line${idx}.mp3`}
                                                label={`Dengarkan baris ${idx + 1}`}
                                                className="mt-1"
                                            />
                                            <p className="flex-1 text-right font-arabic text-2xl leading-loose text-amber-950">{line}</p>
                                        </div>
                                        {showMeanings && (
                                            <p className="text-gray-600 italic text-base mt-1">{qiraah.meanings[idx]}</p>
                                        )}
                                    </div>
                                ))}
                            </div>

                            <h5 className="text-xl font-bold text-amber-900 mb-4 font-sans">Soal Pemahaman</h5>
                            {qiraah.questions.map((q, qi) => {
                                const selected = selectedAnswers[q.id];
                                const isDone = !!xpAwarded[q.id];
                                const isCorrect = selected === q.correctAnswer;
                                return (
                                    <div key={q.id} className="mb-8">
                                        <p className="font-bold text-gray-800 mb-3 font-sans">
                                            {qi + 1}. {q.question}
                                        </p>
                                        <div className="space-y-2">
                                            {q.options.map((opt) => {
                                                const isThisSelected = selected === opt;
                                                let optionClass = 'bg-white border-amber-200 text-gray-800 hover:border-amber-500';
                                                if (isThisSelected && isCorrect) {
                                                    optionClass = 'bg-green-50 border-green-600 text-green-900';
                                                } else if (isThisSelected && !isCorrect) {
                                                    optionClass = 'bg-red-50 border-red-400 text-red-900';
                                                } else if (isDone) {
                                                    optionClass = 'bg-white border-amber-200 text-gray-400';
                                                }
                                                return (
                                                    <button
                                                        key={opt}
                                                        disabled={isDone}
                                                        onClick={() => handleAnswer(q.id, opt, opt === q.correctAnswer)}
                                                        className={`w-full text-left font-sans text-base px-4 py-2 rounded-lg border-2 transition-colors ${optionClass}`}
                                                    >
                                                        {opt}
                                                        {isThisSelected && isCorrect && (
                                                            <span className="font-bold"> ✓ +10 XP</span>
                                                        )}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                        {selected && (
                                            <p className="mt-3 text-base text-gray-700 bg-amber-50 border border-amber-200 rounded-lg p-3 font-sans">
                                                {isCorrect ? 'Benar! ' : 'Belum tepat, coba lagi. '}
                                                {q.explanation}
                                            </p>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    )}

                    {/* Footer Note */}
                    <div className="mt-12 pt-6 border-t-2 border-amber-200/50">
                        <p className="text-center text-amber-800/70 text-sm italic font-sans">
                            (Lebih lengkap pelajari di kitab aslinya)
                        </p>
                    </div>
                </div>

                {/* Footer */}
                <div className="bg-amber-100 p-4 text-center border-t border-amber-200 flex items-center justify-center gap-3">
                    {hasHarakatPractice && onPracticeHarakat && (
                        <button
                            onClick={() => {
                                sound.playClick();
                                onPracticeHarakat(material.chapterId);
                            }}
                            className="bg-amber-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-amber-700 transition-colors shadow-lg active:scale-95"
                        >
                            Latihan Harakat
                        </button>
                    )}
                    <button
                        onClick={() => {
                            sound.playClick();
                            onClose();
                        }}
                        className="bg-amber-800 text-amber-50 px-6 py-2 rounded-lg font-bold hover:bg-amber-900 transition-colors shadow-lg active:scale-95"
                    >
                        Tutup Kitab
                    </button>
                </div>

            </div>
        </div>
    );
}

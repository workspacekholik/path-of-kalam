'use client';

import { StudyMaterial } from '@/data/materials';
import { useSound } from '@/hooks/useSound';
import { BookIcon } from './icons';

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

    if (!isOpen) return null;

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

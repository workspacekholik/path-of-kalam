'use client';

import { useGameStore } from '@/store/gameStore';
import { items } from '@/data/items';
import { useSound } from '@/hooks/useSound';

interface ShopModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function ShopModal({ isOpen, onClose }: ShopModalProps) {
    const { playerStats, buyItem } = useGameStore();
    const sound = useSound();

    if (!isOpen) return null;

    const handleBuy = (itemId: string) => {
        const success = buyItem(itemId);
        if (success) {
            sound.playCorrect(); // Reuse sound
        } else {
            sound.playWrong(); // Reuse sound
        }
    };

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in p-4">
            <div className="bg-[#FFFBF0] rounded-2xl w-full max-w-lg shadow-2xl border-4 border-amber-800 animate-slide-up relative">

                {/* Header */}
                <div className="bg-amber-800 p-4 flex justify-between items-center text-amber-50">
                    <h2 className="text-xl font-bold flex items-center gap-2">
                        <span>⛺</span> Pasar Kalam (Shop)
                    </h2>
                    <div className="flex items-center gap-2">
                        <span className="bg-amber-900 px-3 py-1 rounded-full text-sm">
                            💰 {playerStats.gold} Gold
                        </span>
                        <button onClick={onClose} className="hover:bg-amber-700 p-1 rounded-full">✕</button>
                    </div>
                </div>

                {/* Item List */}
                <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
                    {items.map((item) => {
                        const canAfford = playerStats.gold >= item.price;
                        return (
                            <div key={item.id} className="bg-white p-4 rounded-xl border border-amber-200 shadow-sm flex items-center gap-4">
                                <div className="text-4xl bg-amber-50 p-3 rounded-lg">{item.icon}</div>
                                <div className="flex-1">
                                    <h3 className="font-bold text-amber-900">{item.name}</h3>
                                    <p className="text-sm font-arabic text-amber-600">{item.nameAr}</p>
                                    <p className="text-xs text-gray-500 mt-1">{item.description}</p>
                                </div>
                                <button
                                    onClick={() => handleBuy(item.id)}
                                    disabled={!canAfford}
                                    className={`px-4 py-2 rounded-lg font-bold text-sm transition-all active:scale-95 ${canAfford ? 'bg-amber-600 text-white hover:bg-amber-700 shadow-md' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
                                >
                                    {canAfford ? `Beli (${item.price} G)` : `Need ${item.price} G`}
                                </button>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

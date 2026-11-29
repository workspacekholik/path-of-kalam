'use client';

import { useGameStore } from '@/store/gameStore';
import { items } from '@/data/items';
import { useSound } from '@/hooks/useSound';

interface InventoryModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function InventoryModal({ isOpen, onClose }: InventoryModalProps) {
    const { progression, playerStats, useItem } = useGameStore();
    const sound = useSound();

    if (!isOpen) return null;

    // SAFEGUARD: Handle undefined inventory from legacy save data
    const inventoryData = progression.inventory || [];

    const inventoryItems = inventoryData.map(slot => {
        const itemDef = items.find(i => i.id === slot.itemId);
        return { ...itemDef, count: slot.count };
    }).filter(i => i.id);

    const handleUse = (itemId: string) => {
        const success = useItem(itemId);
        if (success) {
            sound.playVictory(); // Reuse sound
        }
    };

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in p-4">
            <div className="bg-[#FFFBF0] rounded-2xl w-full max-w-lg shadow-2xl border-4 border-amber-800 animate-slide-up relative">

                {/* Header */}
                <div className="bg-amber-800 p-4 flex justify-between items-center text-amber-50">
                    <h2 className="text-xl font-bold flex items-center gap-2">
                        <span>🎒</span> Tas Santri (Inventory)
                    </h2>
                    <div className="flex items-center gap-2">
                        <span className="bg-amber-900 px-3 py-1 rounded-full text-sm">
                            ❤️ {playerStats.hp}/{playerStats.maxHp}
                        </span>
                        <button onClick={onClose} className="hover:bg-amber-700 p-1 rounded-full">✕</button>
                    </div>
                </div>

                {/* Content */}
                <div className="p-6 max-h-[60vh] overflow-y-auto">
                    {inventoryItems.length === 0 ? (
                        <div className="text-center py-10 text-gray-500 italic">
                            Tas kamu kosong. Beli item di Pasar Kalam!
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {inventoryItems.map((item) => (
                                <div key={item.id} className="bg-white p-4 rounded-xl border border-amber-200 shadow-sm flex items-center gap-4">
                                    <div className="text-4xl bg-amber-50 p-3 rounded-lg relative">
                                        {item.icon}
                                        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center border-2 border-white">
                                            {item.count}
                                        </span>
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-bold text-amber-900">{item.name}</h3>
                                        <p className="text-xs text-gray-500 mt-1">{item.description}</p>
                                    </div>
                                    {item.type === 'consumable' && item.effectType === 'heal' && (
                                        <button
                                            onClick={() => handleUse(item.id!)}
                                            className="px-4 py-2 bg-green-600 text-white rounded-lg font-bold text-sm hover:bg-green-700 shadow-md transition-all active:scale-95"
                                        >
                                            Gunakan
                                        </button>
                                    )}
                                    {item.type === 'consumable' && item.effectType !== 'heal' && (
                                        <span className="px-3 py-2 bg-gray-300 text-gray-600 rounded-lg text-xs font-medium">
                                            Gunakan di Battle
                                        </span>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

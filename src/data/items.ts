export interface Item {
    id: string;
    name: string;
    nameAr: string;
    description: string;
    type: 'consumable' | 'equipment';
    effectType: 'heal' | 'buff_xp' | 'buff_damage';
    effectValue: number;
    duration?: number; // In battles, if applicable
    price: number;
    icon: string;
}

export const items: Item[] = [
    // Consumables
    {
        id: 'ink_potion',
        name: 'Tinta Emas',
        nameAr: 'حِبْرُ الذَّهَبِ',
        description: 'Memulihkan 30 HP. Rasanya seperti madu.',
        type: 'consumable',
        effectType: 'heal',
        effectValue: 30,
        price: 50,
        icon: '🧪'
    },
    {
        id: 'coffee_brew',
        name: 'Kopi Santri',
        nameAr: 'قَهْوَةُ النَّشَاطِ',
        description: 'Menambah fokus! Double XP untuk battle berikutnya.',
        type: 'consumable',
        effectType: 'buff_xp',
        effectValue: 2, // Multiplier
        price: 150,
        icon: '☕'
    },

    // Equipment (Could be passive buffs in inventory for now)
    {
        id: 'pen_basic',
        name: 'Pena Bambu',
        nameAr: 'قَلَمُ الخَيْزُرَانِ',
        description: 'Pena sederhana. Menambah 10% Gold dari battle.',
        type: 'equipment',
        effectType: 'buff_damage', // Using damage slot for gold buff logic later or generic buff
        effectValue: 10,
        price: 300,
        icon: '✒️'
    }
];

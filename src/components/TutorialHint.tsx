'use client';

interface Props {
    onOpenInventory: () => void;
    onOpenShop: () => void;
    onDismiss: () => void;
}

/**
 * TutorialHint — petunjuk Tas & Toko di luar sistem dialog.
 * Muncul sekali di peta setelah misi tut_01 selesai, bisa ditutup,
 * dan tidak menghalangi permainan (banner bawah yang bisa di-dismiss).
 * Pilihan "Lihat Tas"/"Lihat Toko" membuka modal yang sudah ada di WorldMap.
 */
export default function TutorialHint({ onOpenInventory, onOpenShop, onDismiss }: Props) {
    return (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-md bg-amber-950/95 text-amber-50 rounded-2xl px-4 py-3 shadow-2xl border border-amber-600/60">
            <div className="flex items-start gap-3">
                <div className="flex-1 min-w-0">
                    <p className="font-bold text-sm mb-1">Petunjuk: Tas &amp; Toko</p>
                    <p className="text-xs text-amber-200/90 leading-relaxed">
                        Item kemenangan tersimpan di Tas (ikon tas di atas). Butuh item lain?
                        Kunjungi Toko dengan Gold yang kau dapat dari kemenangan.
                    </p>
                    <div className="flex gap-2 mt-3">
                        <button
                            onClick={onOpenInventory}
                            className="bg-amber-500 hover:bg-amber-400 text-white text-xs font-bold px-3 py-2 rounded-lg transition-colors active:scale-95"
                        >
                            Lihat Tas
                        </button>
                        <button
                            onClick={onOpenShop}
                            className="bg-amber-800 hover:bg-amber-700 text-amber-50 text-xs font-bold px-3 py-2 rounded-lg border border-amber-600 transition-colors active:scale-95"
                        >
                            Lihat Toko
                        </button>
                    </div>
                </div>
                <button
                    onClick={onDismiss}
                    aria-label="Tutup petunjuk"
                    className="shrink-0 w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-amber-100 font-bold leading-none transition-colors"
                >
                    ✕
                </button>
            </div>
        </div>
    );
}

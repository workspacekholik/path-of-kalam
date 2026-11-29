// Leaderboard pesantren — pengiriman skor client-side (best-effort).
//
// Aturan:
// - Satu entri per perangkat: deviceId stabil (UUID acak) disimpan sekali
//   di localStorage dan dikirim bersama setiap skor.
// - Skor dikirim OTOMATIS setelah battle (menang/kalah), berisi skor
//   TERBAIK pemain saat itu (XP/level dari store — store hanya naik).
// - Debounce: paling cepat 30 detik sekali. Kiriman yang tertahan
//   debounce/offline/gagal masuk antrean localStorage (maks. 1 entri,
//   yang terbaru) dan dicoba lagi saat leaderboard dibuka atau setelah
//   battle berikutnya.
// - Best-effort: TIDAK PERNAH menghambat permainan — semua fungsi di sini
//   menelan error diam-diam dan tidak pernah melempar (throw).
// - Bila LEADERBOARD_API_URL kosong, tidak ada fetch sama sekali.

import { LEADERBOARD_API_URL } from '@/config/leaderboard';
import { useGameStore } from '@/store/gameStore';

export interface ScorePayload {
    name: string;
    xp: number;
    level: number;
    chaptersDone: number;
    deviceId: string;
}

export interface LeaderboardEntry extends ScorePayload {
    rank: number;
    updatedAt: number;
}

export const MAX_NAME_LENGTH = 20;
export const SUBMIT_MIN_INTERVAL_MS = 30 * 1000;

const DEVICE_ID_KEY = 'pok_device_id';
const QUEUE_KEY = 'pok_leaderboard_queue';
const LAST_SENT_KEY = 'pok_leaderboard_last_sent';
const FETCH_TIMEOUT_MS = 8000;

function apiBase(): string {
    return LEADERBOARD_API_URL.trim().replace(/\/+$/, '');
}

function isConfigured(): boolean {
    return apiBase().length > 0;
}

function storageGet(key: string): string | null {
    try {
        return localStorage.getItem(key);
    } catch {
        return null;
    }
}

function storageSet(key: string, value: string): void {
    try {
        localStorage.setItem(key, value);
    } catch {
        // Penyimpanan penuh/tidak tersedia — antrean hilang, permainan jalan terus.
    }
}

// Nama tampil: maks 20 karakter, hanya huruf (termasuk Arab/Latin),
// angka, spasi, titik, strip, garis bawah, dan apostrof. Karakter lain
// (termasuk emoji dan karakter kontrol) dibuang.
export function sanitizeDisplayName(raw: string): string {
    const cleaned = raw
        .replace(/[^\p{L}\p{N} .\-_']/gu, '')
        .replace(/\s+/g, ' ')
        .trim();
    return cleaned.slice(0, MAX_NAME_LENGTH);
}

// deviceId stabil per perangkat — dibuat sekali, dipakai selamanya.
export function getDeviceId(): string {
    let id = storageGet(DEVICE_ID_KEY);
    if (!id) {
        try {
            id = crypto.randomUUID();
        } catch {
            id = 'dev-' + Date.now().toString(36) + '-' + Math.floor(Math.random() * 1e9).toString(36);
        }
        storageSet(DEVICE_ID_KEY, id);
    }
    return id;
}

// Chapter selesai = chapter yang "lolos": chapter c selesai bila chapter
// c+1 sudah terbuka (peta memakai patokan yang sama). Tutorial (ch 0)
// tidak dihitung — chaptersDone hanya menghitung ch 1..14.
export function getChaptersDone(): number {
    const unlocked = useGameStore.getState().progression.unlockedChapters || [];
    return unlocked.filter((id) => id > 0).length;
}

// Skor pemain saat ini dari store, atau null bila nama tampil belum diatur
// (tanpa nama yang valid, server akan menolak — kiriman ditunda sampai
// pemain mengisi nama sekali di layar leaderboard).
export function buildScorePayload(): ScorePayload | null {
    const state = useGameStore.getState();
    const name = sanitizeDisplayName(state.playerName || '');
    if (!name) return null;
    return {
        name,
        xp: Math.max(0, Math.floor(state.playerStats.xp || 0)),
        level: Math.max(1, Math.floor(state.playerStats.level || 1)),
        chaptersDone: getChaptersDone(),
        deviceId: getDeviceId(),
    };
}

function readQueue(): ScorePayload | null {
    try {
        const raw = storageGet(QUEUE_KEY);
        if (!raw) return null;
        const parsed: unknown = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object') return null;
        const p = parsed as Partial<ScorePayload>;
        if (typeof p.deviceId !== 'string' || typeof p.xp !== 'number') return null;
        return {
            name: typeof p.name === 'string' ? p.name : '',
            xp: p.xp,
            level: typeof p.level === 'number' ? p.level : 1,
            chaptersDone: typeof p.chaptersDone === 'number' ? p.chaptersDone : 0,
            deviceId: p.deviceId,
        };
    } catch {
        return null;
    }
}

function writeQueue(payload: ScorePayload): void {
    storageSet(QUEUE_KEY, JSON.stringify(payload));
}

function clearQueue(): void {
    try {
        localStorage.removeItem(QUEUE_KEY);
    } catch {
        // abaikan
    }
}

// Satu-satunya tempat POST terjadi. Mengembalikan true bila server
// menerima (2xx). 429 (rate limit) juga dianggap "terkirim" — server
// sudah menyimpan skor terbaik perangkat ini, jadi tidak perlu antre.
async function postScore(payload: ScorePayload): Promise<boolean> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
    try {
        const res = await fetch(apiBase() + '/api/scores', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
            signal: controller.signal,
        });
        return res.ok || res.status === 429;
    } catch {
        return false;
    } finally {
        clearTimeout(timer);
    }
}

// Kirim skor pemain saat ini — dipanggil otomatis saat battle berakhir
// (menang/kalah) dari useBattle dan useModeBattle. Fire-and-forget:
// tidak mengembalikan promise yang perlu ditunggu, tidak pernah throw.
export function submitScoreAfterBattle(): void {
    void (async () => {
        try {
            const payload = buildScorePayload();
            if (!payload) return; // nama belum diatur — tunggu sampai diisi
            if (!isConfigured()) {
                // API belum terhubung: simpan ke antrean supaya terkirim
                // otomatis begitu URL diisi dan leaderboard dibuka.
                writeQueue(payload);
                return;
            }
            const lastSent = Number(storageGet(LAST_SENT_KEY) || 0);
            if (Date.now() - lastSent < SUBMIT_MIN_INTERVAL_MS) {
                // Debounce: terlalu cepat sejak kiriman terakhir — antrekan
                // skor terbaru; flush berikutnya yang mengirimnya.
                writeQueue(payload);
                return;
            }
            const sent = await postScore(payload);
            if (sent) {
                storageSet(LAST_SENT_KEY, String(Date.now()));
                clearQueue();
            } else {
                writeQueue(payload);
            }
        } catch {
            // Best-effort: kegagalan apa pun tidak boleh mengganggu permainan.
        }
    })();
}

// Coba kirim antrean yang tertunda — dipanggil saat leaderboard dibuka.
// Nama yang kosong di antrean diisi dari nama pemain saat ini; bila masih
// kosong, antrean dibiarkan untuk nanti.
export function flushLeaderboardQueue(): void {
    void (async () => {
        try {
            if (!isConfigured()) return;
            const queued = readQueue();
            if (!queued) return;
            if (!queued.name) {
                const current = buildScorePayload();
                if (!current) return;
                queued.name = current.name;
                // Skor terbaru selalu menang atas antrean lama.
                queued.xp = Math.max(queued.xp, current.xp);
                queued.level = Math.max(queued.level, current.level);
                queued.chaptersDone = Math.max(queued.chaptersDone, current.chaptersDone);
            }
            const sent = await postScore(queued);
            if (sent) {
                storageSet(LAST_SENT_KEY, String(Date.now()));
                clearQueue();
            }
        } catch {
            // Best-effort.
        }
    })();
}

export type LeaderboardFetchResult =
    | { status: 'not-configured'; entries: [] }
    | { status: 'ok'; entries: LeaderboardEntry[] }
    | { status: 'error'; entries: [] };

// Ambil 100 peringkat teratas dari API. Tidak pernah throw.
export async function fetchLeaderboard(): Promise<LeaderboardFetchResult> {
    if (!isConfigured()) return { status: 'not-configured', entries: [] };
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
    try {
        const res = await fetch(apiBase() + '/api/scores', { signal: controller.signal });
        if (!res.ok) return { status: 'error', entries: [] };
        const data: unknown = await res.json();
        if (!Array.isArray(data)) return { status: 'error', entries: [] };
        const entries: LeaderboardEntry[] = [];
        for (const item of data as Partial<LeaderboardEntry>[]) {
            if (!item || typeof item.name !== 'string') continue;
            entries.push({
                rank: typeof item.rank === 'number' ? item.rank : entries.length + 1,
                name: item.name,
                xp: typeof item.xp === 'number' ? item.xp : 0,
                level: typeof item.level === 'number' ? item.level : 1,
                chaptersDone: typeof item.chaptersDone === 'number' ? item.chaptersDone : 0,
                deviceId: typeof item.deviceId === 'string' ? item.deviceId : '',
                updatedAt: typeof item.updatedAt === 'number' ? item.updatedAt : 0,
            });
        }
        return { status: 'ok', entries };
    } catch {
        return { status: 'error', entries: [] };
    } finally {
        clearTimeout(timer);
    }
}

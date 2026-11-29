// Sound System using Web Audio API for synthesized game sounds
// This approach works offline without needing external audio files

class SoundManager {
    private audioContext: AudioContext | null = null;
    private masterVolume: number = 0.5;
    private isMuted: boolean = false;

    private getContext(): AudioContext {
        if (!this.audioContext) {
            this.audioContext = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
        }
        return this.audioContext;
    }

    setVolume(volume: number) {
        this.masterVolume = Math.max(0, Math.min(1, volume));
    }

    setMuted(muted: boolean) {
        this.isMuted = muted;
    }

    toggleMute() {
        this.isMuted = !this.isMuted;
        return this.isMuted;
    }

    // Play a tone with specific frequency and duration
    private playTone(
        frequency: number,
        duration: number,
        type: OscillatorType = 'sine',
        attack: number = 0.01,
        decay: number = 0.1
    ) {
        if (this.isMuted) return;

        const ctx = this.getContext();
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);

        oscillator.type = type;
        oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);

        // ADSR envelope
        gainNode.gain.setValueAtTime(0, ctx.currentTime);
        gainNode.gain.linearRampToValueAtTime(this.masterVolume, ctx.currentTime + attack);
        gainNode.gain.linearRampToValueAtTime(this.masterVolume * 0.7, ctx.currentTime + attack + decay);
        gainNode.gain.linearRampToValueAtTime(0, ctx.currentTime + duration);

        oscillator.start(ctx.currentTime);
        oscillator.stop(ctx.currentTime + duration);
    }

    // Play multiple tones in sequence (melody)
    private playMelody(notes: { freq: number; dur: number; delay: number }[], type: OscillatorType = 'sine') {
        notes.forEach(note => {
            setTimeout(() => {
                this.playTone(note.freq, note.dur, type);
            }, note.delay * 1000);
        });
    }

    // === GAME SOUNDS ===

    // Correct answer - happy ascending chime
    playCorrect() {
        this.playMelody([
            { freq: 523.25, dur: 0.1, delay: 0 },      // C5
            { freq: 659.25, dur: 0.1, delay: 0.1 },    // E5
            { freq: 783.99, dur: 0.2, delay: 0.2 },    // G5
        ], 'sine');
    }

    // Wrong answer - descending buzz
    playWrong() {
        this.playMelody([
            { freq: 311.13, dur: 0.15, delay: 0 },     // Eb4
            { freq: 233.08, dur: 0.25, delay: 0.15 },  // Bb3
        ], 'sawtooth');
    }

    // Button click - soft pop
    playClick() {
        this.playTone(800, 0.05, 'sine', 0.005, 0.02);
    }

    // Battle start - epic fanfare
    playBattleStart() {
        this.playMelody([
            { freq: 261.63, dur: 0.15, delay: 0 },     // C4
            { freq: 329.63, dur: 0.15, delay: 0.15 },  // E4
            { freq: 392.00, dur: 0.15, delay: 0.3 },   // G4
            { freq: 523.25, dur: 0.4, delay: 0.45 },   // C5
        ], 'square');
    }

    // Victory - triumphant melody
    playVictory() {
        this.playMelody([
            { freq: 523.25, dur: 0.2, delay: 0 },      // C5
            { freq: 659.25, dur: 0.2, delay: 0.2 },    // E5
            { freq: 783.99, dur: 0.2, delay: 0.4 },    // G5
            { freq: 1046.50, dur: 0.5, delay: 0.6 },   // C6
        ], 'sine');
    }

    // Defeat - sad descending melody
    playDefeat() {
        this.playMelody([
            { freq: 392.00, dur: 0.3, delay: 0 },      // G4
            { freq: 349.23, dur: 0.3, delay: 0.3 },    // F4
            { freq: 293.66, dur: 0.3, delay: 0.6 },    // D4
            { freq: 261.63, dur: 0.5, delay: 0.9 },    // C4
        ], 'triangle');
    }

    // Combo increase - quick ascending ding
    playCombo() {
        this.playTone(880, 0.1, 'sine', 0.01, 0.05);
    }

    // Level up - magical ascending sweep
    playLevelUp() {
        const ctx = this.getContext();
        if (this.isMuted) return;

        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);

        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(300, ctx.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.5);

        gainNode.gain.setValueAtTime(0, ctx.currentTime);
        gainNode.gain.linearRampToValueAtTime(this.masterVolume, ctx.currentTime + 0.1);
        gainNode.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.5);

        oscillator.start(ctx.currentTime);
        oscillator.stop(ctx.currentTime + 0.5);
    }

    // Page turn - soft rustle
    playPageTurn() {
        if (this.isMuted) return;

        const ctx = this.getContext();
        const bufferSize = ctx.sampleRate * 0.1;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);

        // Generate white noise
        for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.3));
        }

        const source = ctx.createBufferSource();
        const filter = ctx.createBiquadFilter();
        const gainNode = ctx.createGain();

        source.buffer = buffer;
        filter.type = 'lowpass';
        filter.frequency.value = 2000;

        source.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(ctx.destination);

        gainNode.gain.value = this.masterVolume * 0.3;
        source.start();
    }

    // XP gain - coin-like ding
    playXPGain() {
        this.playMelody([
            { freq: 1318.51, dur: 0.08, delay: 0 },    // E6
            { freq: 1567.98, dur: 0.15, delay: 0.08 }, // G6
        ], 'sine');
    }
}

// Singleton instance
export const soundManager = new SoundManager();

// React hook for sound
export function useSound() {
    return {
        playCorrect: () => soundManager.playCorrect(),
        playWrong: () => soundManager.playWrong(),
        playClick: () => soundManager.playClick(),
        playBattleStart: () => soundManager.playBattleStart(),
        playVictory: () => soundManager.playVictory(),
        playDefeat: () => soundManager.playDefeat(),
        playCombo: () => soundManager.playCombo(),
        playLevelUp: () => soundManager.playLevelUp(),
        playPageTurn: () => soundManager.playPageTurn(),
        playXPGain: () => soundManager.playXPGain(),
        setVolume: (v: number) => soundManager.setVolume(v),
        toggleMute: () => soundManager.toggleMute(),
        setMuted: (m: boolean) => soundManager.setMuted(m),
    };
}

// Sound Effects Manager

export class SoundEffects {
    constructor() {
        this.enabled = true;
        this.audioContext = null;
        this.initAudio();
    }

    initAudio() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
            console.warn('Web Audio API not supported');
            this.enabled = false;
        }
    }

    playBeep(frequency, duration, volume = 0.3) {
        if (!this.enabled || !this.audioContext) return;

        try {
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);

            oscillator.frequency.value = frequency;
            gainNode.gain.value = volume;

            oscillator.start();

            setTimeout(() => {
                oscillator.stop();
            }, duration);
        } catch (e) {
            // Audio context not running
        }
    }

    playCompareSound() {
        this.playBeep(440, 50, 0.2);
    }

    playSwapSound() {
        this.playBeep(660, 80, 0.3);
    }

    playFoundSound() {
        this.playBeep(880, 200, 0.4);
        setTimeout(() => this.playBeep(1046, 200, 0.4), 150);
    }

    playNotFoundSound() {
        this.playBeep(330, 300, 0.3);
        setTimeout(() => this.playBeep(294, 300, 0.3), 200);
    }

    playCompleteSound() {
        this.playBeep(523, 150, 0.3);
        setTimeout(() => this.playBeep(659, 150, 0.3), 150);
        setTimeout(() => this.playBeep(784, 300, 0.4), 300);
    }

    playSortedSound() {
        this.playBeep(523, 100, 0.3);
        setTimeout(() => this.playBeep(587, 100, 0.3), 100);
        setTimeout(() => this.playBeep(659, 100, 0.3), 200);
        setTimeout(() => this.playBeep(784, 300, 0.4), 300);
    }

    enable() {
        this.enabled = true;
        // Resume audio context after user interaction
        if (this.audioContext && this.audioContext.state === 'suspended') {
            this.audioContext.resume();
        }
    }

    disable() {
        this.enabled = false;
    }

    resumeAudio() {
        if (this.audioContext && this.audioContext.state === 'suspended') {
            this.audioContext.resume();
        }
    }
}

export const soundEffects = new SoundEffects();
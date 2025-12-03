
export class SoundService {
  private audioContext: AudioContext | null = null;

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.audioContext) {
      try {
        this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      } catch (e) {
        console.error('Web Audio API not supported', e);
      }
    }
    return this.audioContext;
  }

  private resumeContext() {
    const ctx = this.getContext();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(e => console.error(e));
    }
    return ctx;
  }

  playCorrect() {
    const ctx = this.resumeContext();
    if (!ctx) return;
    
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    // High pitched pleasant 'ding'
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(600, ctx.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.1);
    
    gainNode.gain.setValueAtTime(0.1, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.1, ctx.currentTime + 0.1);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
    
    oscillator.start();
    oscillator.stop(ctx.currentTime + 0.5);
  }

  playIncorrect() {
    const ctx = this.resumeContext();
    if (!ctx) return;

    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    // Low pitched discordant 'buzz'
    oscillator.type = 'sawtooth';
    oscillator.frequency.setValueAtTime(150, ctx.currentTime);
    oscillator.frequency.linearRampToValueAtTime(100, ctx.currentTime + 0.3);
    
    gainNode.gain.setValueAtTime(0.1, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
    
    oscillator.start();
    oscillator.stop(ctx.currentTime + 0.4);
  }

  playUnlock() {
    const ctx = this.resumeContext();
    if (!ctx) return;
    
    const now = ctx.currentTime;
    // Magical Chime (Arpeggio)
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C Major arpeggio
    
    notes.forEach((note, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.type = 'sine';
      osc.frequency.value = note;
      
      const startTime = now + i * 0.08;
      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.1, startTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.5);
      
      osc.start(startTime);
      osc.stop(startTime + 0.5);
    });
  }

  playFanfare() {
    const ctx = this.resumeContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    // Fanfare Melody
    const notes = [
      { f: 523.25, d: 0.2, t: 0 },    // C
      { f: 523.25, d: 0.2, t: 0.2 },  // C
      { f: 523.25, d: 0.2, t: 0.4 },  // C
      { f: 659.25, d: 0.4, t: 0.6 },  // E
      { f: 783.99, d: 0.4, t: 1.0 },  // G
      { f: 1046.50, d: 0.8, t: 1.4 }  // High C
    ];

    notes.forEach(n => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.type = 'triangle';
      osc.frequency.value = n.f;

      const startTime = now + n.t;
      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.2, startTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + n.d);

      osc.start(startTime);
      osc.stop(startTime + n.d);
    });
  }
}

export const soundService = new SoundService();

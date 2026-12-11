/**
 * Web Audio Western Synthesizer & Soundscape Engine
 * Provides authentic frontier acoustic picking, harmonica bends, campfire crackle,
 * desert wind ambiance, and cowboy sound effects without relying on broken external audio files.
 */

class WesternAudioEngine {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private currentTrackIndex = 0;
  private playbackInterval: any = null;
  private currentNoteIndex = 0;

  // Master Gain & Effects
  private masterGain: GainNode | null = null;
  private campfireGain: GainNode | null = null;
  private windGain: GainNode | null = null;
  private campfireInterval: any = null;
  private windSource: AudioBufferSourceNode | null = null;

  // State toggles
  public isCampfireActive = false;
  public isWindActive = false;
  public volume = 0.7;

  // Listeners
  private onStateChangeCallbacks: Array<(state: { isPlaying: boolean; trackName: string; currentTrackIndex: number }) => void> = [];

  public tracks = [
    {
      title: 'Sonoran Sunset Ballad',
      style: 'Fingerpicked Acoustic Western Guitar',
      bpm: 78,
      brother: 'Jesse Lone-Wolf',
      notes: [
        // Chord sequence in key of D / G with open folk voicings (frequencies in Hz)
        { freq: 146.83, dur: 0.5, type: 'bass' }, // D3
        { freq: 220.00, dur: 0.25, type: 'pluck' }, // A3
        { freq: 293.66, dur: 0.25, type: 'pluck' }, // D4
        { freq: 369.99, dur: 0.5, type: 'melody' }, // F#4
        { freq: 293.66, dur: 0.25, type: 'pluck' },
        { freq: 220.00, dur: 0.25, type: 'pluck' },

        { freq: 196.00, dur: 0.5, type: 'bass' }, // G3
        { freq: 246.94, dur: 0.25, type: 'pluck' }, // B3
        { freq: 392.00, dur: 0.25, type: 'pluck' }, // G4
        { freq: 440.00, dur: 0.5, type: 'melody' }, // A4
        { freq: 392.00, dur: 0.25, type: 'pluck' },
        { freq: 246.94, dur: 0.25, type: 'pluck' },

        { freq: 220.00, dur: 0.5, type: 'bass' }, // A3
        { freq: 277.18, dur: 0.25, type: 'pluck' }, // C#4
        { freq: 329.63, dur: 0.25, type: 'pluck' }, // E4
        { freq: 440.00, dur: 0.5, type: 'melody' }, // A4
        { freq: 369.99, dur: 0.35, type: 'melody' }, // F#4
        { freq: 293.66, dur: 0.6, type: 'melody' }, // D4
      ],
    },
    {
      title: 'Superstition Outlaw Blues',
      style: 'Campfire Harmonica & Minor Western Strum',
      bpm: 88,
      brother: 'Wyatt Lone-Wolf',
      notes: [
        { freq: 164.81, dur: 0.4, type: 'bass' }, // E3
        { freq: 246.94, dur: 0.2, type: 'pluck' }, // B3
        { freq: 329.63, dur: 0.3, type: 'pluck' }, // E4
        { freq: 392.00, dur: 0.6, type: 'harmonica' }, // G4 bend
        { freq: 369.99, dur: 0.3, type: 'harmonica' }, // F#4
        { freq: 329.63, dur: 0.5, type: 'harmonica' }, // E4

        { freq: 174.61, dur: 0.4, type: 'bass' }, // F3
        { freq: 261.63, dur: 0.2, type: 'pluck' },
        { freq: 349.23, dur: 0.3, type: 'pluck' },
        { freq: 440.00, dur: 0.5, type: 'harmonica' },
        { freq: 392.00, dur: 0.3, type: 'harmonica' },
        { freq: 329.63, dur: 0.7, type: 'harmonica' },
      ],
    },
    {
      title: 'Dusty Trail Gallop',
      style: 'Rhythm Strumming & Prairie Cadence',
      bpm: 104,
      brother: 'Travis Lone-Wolf',
      notes: [
        { freq: 196.00, dur: 0.3, type: 'bass' },
        { freq: 293.66, dur: 0.2, type: 'pluck' },
        { freq: 392.00, dur: 0.2, type: 'pluck' },
        { freq: 493.88, dur: 0.3, type: 'melody' },
        { freq: 440.00, dur: 0.2, type: 'melody' },
        { freq: 392.00, dur: 0.3, type: 'melody' },
        { freq: 293.66, dur: 0.2, type: 'pluck' },

        { freq: 146.83, dur: 0.3, type: 'bass' },
        { freq: 220.00, dur: 0.2, type: 'pluck' },
        { freq: 369.99, dur: 0.3, type: 'melody' },
        { freq: 293.66, dur: 0.4, type: 'melody' },
      ],
    },
    {
      title: 'Midnight Prairie Starlight',
      style: 'Quiet Porch Harmonics & Night Breeze',
      bpm: 64,
      brother: 'Beau Lone-Wolf',
      notes: [
        { freq: 196.00, dur: 0.8, type: 'bass' },
        { freq: 293.66, dur: 0.4, type: 'pluck' },
        { freq: 392.00, dur: 0.6, type: 'pluck' },
        { freq: 587.33, dur: 0.8, type: 'melody' }, // D5
        { freq: 493.88, dur: 0.5, type: 'melody' }, // B4
        { freq: 392.00, dur: 0.9, type: 'melody' }, // G4
      ],
    },
  ];

  private initContext() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioContextClass();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public subscribe(cb: (state: { isPlaying: boolean; trackName: string; currentTrackIndex: number }) => void) {
    this.onStateChangeCallbacks.push(cb);
    return () => {
      this.onStateChangeCallbacks = this.onStateChangeCallbacks.filter(c => c !== cb);
    };
  }

  private notify() {
    const currentTrack = this.tracks[this.currentTrackIndex];
    this.onStateChangeCallbacks.forEach(cb =>
      cb({
        isPlaying: this.isPlaying,
        trackName: currentTrack ? currentTrack.title : '',
        currentTrackIndex: this.currentTrackIndex,
      })
    );
  }

  public setVolume(val: number) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
    }
  }

  // Synthesize an authentic acoustic guitar note with rich harmonics and natural decay
  private playAcousticNote(freq: number, duration: number, type: 'bass' | 'pluck' | 'melody' | 'harmonica') {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    if (type === 'harmonica') {
      // Warm reedy dual-oscillator harmonica sound with slight vibrato
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const harmonicaGain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc1.type = 'sawtooth';
      osc2.type = 'triangle';
      osc1.frequency.setValueAtTime(freq, now);
      osc2.frequency.setValueAtTime(freq * 1.003, now); // slight chorus detune

      // Warm nasal bandpass characteristic of blues harmonica
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(freq * 1.5, now);
      filter.Q.setValueAtTime(3.0, now);

      harmonicaGain.gain.setValueAtTime(0.001, now);
      harmonicaGain.gain.linearRampToValueAtTime(0.18, now + 0.05); // attack
      harmonicaGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(harmonicaGain);
      harmonicaGain.connect(this.masterGain);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + duration + 0.05);
      osc2.stop(now + duration + 0.05);
      return;
    }

    // Acoustic Guitar String Simulation (warm body filter + rich pluck decay)
    const fundamental = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const stringGain = this.ctx.createGain();
    const bodyFilter = this.ctx.createBiquadFilter();

    fundamental.type = type === 'bass' ? 'triangle' : 'triangle';
    overtone.type = 'sawtooth';

    fundamental.frequency.setValueAtTime(freq, now);
    overtone.frequency.setValueAtTime(freq * 2, now);

    bodyFilter.type = 'lowpass';
    bodyFilter.frequency.setValueAtTime(type === 'bass' ? 700 : 1800, now);
    bodyFilter.frequency.exponentialRampToValueAtTime(300, now + duration);

    const initialGain = type === 'bass' ? 0.32 : type === 'melody' ? 0.28 : 0.22;
    stringGain.gain.setValueAtTime(0.001, now);
    stringGain.gain.linearRampToValueAtTime(initialGain, now + 0.015);
    stringGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    fundamental.connect(bodyFilter);
    overtone.connect(bodyFilter);
    bodyFilter.connect(stringGain);
    stringGain.connect(this.masterGain);

    fundamental.start(now);
    overtone.start(now);
    fundamental.stop(now + duration + 0.05);
    overtone.stop(now + duration + 0.05);
  }

  // Play the sequence of notes for the current western track
  private stepPlayback() {
    const track = this.tracks[this.currentTrackIndex];
    if (!track) return;

    const note = track.notes[this.currentNoteIndex];
    if (note) {
      this.playAcousticNote(note.freq, note.dur, note.type as any);
      this.currentNoteIndex = (this.currentNoteIndex + 1) % track.notes.length;
    }
  }

  public play() {
    this.initContext();
    if (this.isPlaying) return;

    this.isPlaying = true;
    this.notify();

    const track = this.tracks[this.currentTrackIndex];
    const intervalMs = Math.round((60 / track.bpm) * 500);

    this.stepPlayback();
    this.playbackInterval = setInterval(() => {
      this.stepPlayback();
    }, intervalMs);

    if (this.isCampfireActive) {
      this.startCampfireSound();
    }
    if (this.isWindActive) {
      this.startWindSound();
    }
  }

  public pause() {
    this.isPlaying = false;
    if (this.playbackInterval) {
      clearInterval(this.playbackInterval);
      this.playbackInterval = null;
    }
    this.stopCampfireSound();
    this.stopWindSound();
    this.notify();
  }

  public togglePlay() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  public selectTrack(index: number) {
    const wasPlaying = this.isPlaying;
    this.pause();
    this.currentTrackIndex = (index + this.tracks.length) % this.tracks.length;
    this.currentNoteIndex = 0;
    if (wasPlaying) {
      this.play();
    } else {
      this.notify();
    }
  }

  public nextTrack() {
    this.selectTrack(this.currentTrackIndex + 1);
  }

  public prevTrack() {
    this.selectTrack(this.currentTrackIndex - 1);
  }

  // Ambient sound: Campfire crackling
  public toggleCampfire() {
    this.isCampfireActive = !this.isCampfireActive;
    if (this.isCampfireActive) {
      this.startCampfireSound();
    } else {
      this.stopCampfireSound();
    }
    return this.isCampfireActive;
  }

  private startCampfireSound() {
    this.initContext();
    if (!this.ctx || !this.masterGain || this.campfireInterval) return;

    this.campfireInterval = setInterval(() => {
      if (!this.ctx || !this.masterGain || !this.isCampfireActive) return;
      // White noise pop / snap
      const bufferSize = Math.floor(this.ctx.sampleRate * 0.03);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
      }

      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.setValueAtTime(1200 + Math.random() * 2000, this.ctx.currentTime);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.04 + Math.random() * 0.07, this.ctx.currentTime);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      noise.start();
    }, 180 + Math.random() * 250);
  }

  private stopCampfireSound() {
    if (this.campfireInterval) {
      clearInterval(this.campfireInterval);
      this.campfireInterval = null;
    }
  }

  // Ambient sound: Desert Night Wind
  public toggleWind() {
    this.isWindActive = !this.isWindActive;
    if (this.isWindActive) {
      this.startWindSound();
    } else {
      this.stopWindSound();
    }
    return this.isWindActive;
  }

  private startWindSound() {
    this.initContext();
    if (!this.ctx || !this.masterGain || this.windSource) return;

    const bufferSize = this.ctx.sampleRate * 2;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = data[i];
    }

    this.windSource = this.ctx.createBufferSource();
    this.windSource.buffer = buffer;
    this.windSource.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(350, this.ctx.currentTime);
    filter.Q.setValueAtTime(1.5, this.ctx.currentTime);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.05, this.ctx.currentTime);

    this.windSource.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    this.windSource.start();
  }

  private stopWindSound() {
    if (this.windSource) {
      try {
        this.windSource.stop();
        this.windSource.disconnect();
      } catch {}
      this.windSource = null;
    }
  }

  // Interactive Cowboy Soundboard Triggers
  public triggerSoundEffect(effect: 'spurs' | 'horse' | 'rifle' | 'yeehaw' | 'guitar_strum') {
    this.initContext();
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    switch (effect) {
      case 'spurs': {
        // Metallic high frequency jingle
        for (let i = 0; i < 4; i++) {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(3200 + i * 400 + Math.random() * 200, now + i * 0.04);
          gain.gain.setValueAtTime(0.12, now + i * 0.04);
          gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.04 + 0.12);
          osc.connect(gain);
          gain.connect(this.masterGain);
          osc.start(now + i * 0.04);
          osc.stop(now + i * 0.04 + 0.15);
        }
        break;
      }
      case 'rifle': {
        // Crisp mechanical lever-action cock
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(450, now);
        osc.frequency.exponentialRampToValueAtTime(120, now + 0.08);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start(now);
        osc.stop(now + 0.1);

        setTimeout(() => {
          if (!this.ctx || !this.masterGain) return;
          const osc2 = this.ctx.createOscillator();
          const gain2 = this.ctx.createGain();
          osc2.type = 'triangle';
          osc2.frequency.setValueAtTime(750, this.ctx.currentTime);
          osc2.frequency.exponentialRampToValueAtTime(200, this.ctx.currentTime + 0.06);
          gain2.gain.setValueAtTime(0.25, this.ctx.currentTime);
          gain2.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.07);
          osc2.connect(gain2);
          gain2.connect(this.masterGain);
          osc2.start();
          osc2.stop(this.ctx.currentTime + 0.08);
        }, 80);
        break;
      }
      case 'horse': {
        // Gentle horse whinny frequency modulation
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(480, now);
        osc.frequency.linearRampToValueAtTime(820, now + 0.2);
        osc.frequency.linearRampToValueAtTime(540, now + 0.4);
        osc.frequency.linearRampToValueAtTime(650, now + 0.6);
        osc.frequency.exponentialRampToValueAtTime(320, now + 0.9);

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1200, now);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.18, now + 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.9);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.masterGain);
        osc.start(now);
        osc.stop(now + 0.95);
        break;
      }
      case 'guitar_strum': {
        // Rich open D major chord strum
        const chord = [146.83, 220.00, 293.66, 369.99, 440.00];
        chord.forEach((freq, idx) => {
          this.playAcousticNote(freq, 1.8, idx === 0 ? 'bass' : 'melody');
        });
        break;
      }
      case 'yeehaw': {
        // High spirited western vocal yell synth
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(300, now);
        osc.frequency.exponentialRampToValueAtTime(750, now + 0.18);
        osc.frequency.exponentialRampToValueAtTime(420, now + 0.45);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.2, now + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);

        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start(now);
        osc.stop(now + 0.55);
        break;
      }
    }
  }
}

export const westernAudio = new WesternAudioEngine();

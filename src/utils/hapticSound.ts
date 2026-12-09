// Synthesized Web Audio tactile feedback extracted from ui-vault (microcraft-six-interactions)
// Zero external audio files; gracefully no-ops under headless/muted/reduced-motion contexts.
class HapticSoundEngine {
  private ctx: AudioContext | null = null
  public enabled = true

  private ensureContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return null
    try {
      if (!this.ctx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
        if (!AudioCtx) return null
        this.ctx = new AudioCtx()
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume()
      }
      return this.ctx
    } catch {
      return null
    }
  }

  public tick(pitch = 780) {
    const ctx = this.ensureContext()
    if (!ctx) return
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(pitch, now)
    osc.frequency.exponentialRampToValueAtTime(pitch * 0.45, now + 0.022)
    gain.gain.setValueAtTime(0.028, now)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.024)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.026)
  }

  public pop(freq = 520) {
    const ctx = this.ensureContext()
    if (!ctx) return
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(freq * 0.72, now)
    osc.frequency.exponentialRampToValueAtTime(freq * 1.25, now + 0.06)
    gain.gain.setValueAtTime(0.04, now)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.095)
  }

  public successChime() {
    const ctx = this.ensureContext()
    if (!ctx) return
    const notes = [587.33, 880, 1174.66] // D5 -> A5 -> D6
    notes.forEach((freq, i) => {
      const now = ctx.currentTime + i * 0.055
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, now)
      gain.gain.setValueAtTime(0.036, now)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now)
      osc.stop(now + 0.25)
    })
  }

  public snap() {
    const ctx = this.ensureContext()
    if (!ctx) return
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(360, now)
    osc.frequency.exponentialRampToValueAtTime(640, now + 0.045)
    gain.gain.setValueAtTime(0.032, now)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.065)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.07)
  }
}

export const hapticSound = new HapticSoundEngine()

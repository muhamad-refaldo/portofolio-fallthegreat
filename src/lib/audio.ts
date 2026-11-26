type SoundType = "tap" | "page" | "stamp";

let audioContext: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const win = window as Window & { webkitAudioContext?: typeof AudioContext };
  const AudioCtor = window.AudioContext ?? win.webkitAudioContext;
  if (!AudioCtor) return null;
  audioContext ??= new AudioCtor();
  if (audioContext.state === "suspended") void audioContext.resume();
  return audioContext;
}

let masterGain: GainNode | null = null;

function getMasterGain(ctx: AudioContext): GainNode {
  if (!masterGain) {
    masterGain = ctx.createGain();
    masterGain.gain.value = 0.9;
    masterGain.connect(ctx.destination);
  }
  return masterGain;
}

function makeNoise(ctx: AudioContext, duration: number): AudioBufferSourceNode {
  const length = Math.max(1, Math.floor(ctx.sampleRate * duration));
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    const envelope = Math.sin((i / length) * Math.PI);
    data[i] = (Math.random() * 2 - 1) * envelope;
  }
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  return source;
}

export function playStudioSound(enabled: boolean, type: SoundType = "tap"): void {
  if (!enabled || typeof window === "undefined") return;
  try {
    const ctx = getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const output = getMasterGain(ctx);
    const gain = ctx.createGain();
    gain.connect(output);

    if (type === "page") {
      const duration = 0.16;
      const noise = makeNoise(ctx, duration);
      const bandpass = ctx.createBiquadFilter();
      bandpass.type = "bandpass";
      bandpass.frequency.setValueAtTime(1600, now);
      bandpass.frequency.exponentialRampToValueAtTime(1150, now + duration);
      bandpass.Q.value = 1.1;
      const lowpass = ctx.createBiquadFilter();
      lowpass.type = "lowpass";
      lowpass.frequency.value = 4200;
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      noise.connect(bandpass);
      bandpass.connect(lowpass);
      lowpass.connect(gain);
      noise.start(now);
      noise.stop(now + duration);
      return;
    }

    if (type === "stamp") {
      const duration = 0.18;
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.exponentialRampToValueAtTime(55, now + duration);
      gain.gain.setValueAtTime(0.26, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      osc.start(now);
      osc.stop(now + duration);

      const clickGain = ctx.createGain();
      clickGain.connect(output);
      clickGain.gain.setValueAtTime(0.12, now);
      clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
      const click = makeNoise(ctx, 0.035);
      const highpass = ctx.createBiquadFilter();
      highpass.type = "highpass";
      highpass.frequency.value = 1800;
      click.connect(highpass);
      highpass.connect(clickGain);
      click.start(now);
      click.stop(now + 0.035);
      return;
    }

    const duration = 0.085;
    const osc = ctx.createOscillator();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(620, now);
    osc.frequency.exponentialRampToValueAtTime(240, now + 0.05);
    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    osc.start(now);
    osc.stop(now + duration);

    const bodyGain = ctx.createGain();
    bodyGain.connect(output);
    bodyGain.gain.setValueAtTime(0.08, now);
    bodyGain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    const body = ctx.createOscillator();
    body.type = "sine";
    body.frequency.setValueAtTime(210, now);
    body.frequency.exponentialRampToValueAtTime(150, now + 0.06);
    body.connect(bodyGain);
    body.start(now);
    body.stop(now + 0.06);
  } catch {
    // Audio is optional; ignore blocked autoplay/unsupported devices.
  }
}

export async function copyTextSafe(text: string): Promise<boolean> {
  if (typeof window === "undefined") return false;
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // fall through to legacy copy
    }
  }
  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand("copy");
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
}

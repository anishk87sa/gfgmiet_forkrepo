const key = "gfgmiet:interface-sounds:v1";
let enabled = false,
  storageOverride: boolean | null = null,
  context: AudioContext | null = null,
  last = -Infinity;
export function getInterfaceSoundsEnabled() {
  if (typeof window === "undefined") return false;
  if (storageOverride !== null) return storageOverride;
  try {
    return window.localStorage.getItem(key) === "true";
  } catch {
    return enabled;
  }
}
export function setInterfaceSoundsEnabled(value: boolean) {
  enabled = value;
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, String(value));
    storageOverride = null;
  } catch {
    storageOverride = value;
  }
  if (!value && context) void context.suspend().catch(() => {});
}
export function playInterfaceSound(cue: "select" | "complete") {
  if (
    typeof window === "undefined" ||
    !getInterfaceSoundsEnabled() ||
    document.visibilityState !== "visible" ||
    !navigator.userActivation?.isActive ||
    performance.now() - last < 120
  )
    return;
  try {
    if (!window.AudioContext) return;
    if (!context) {
      context = new window.AudioContext();
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState !== "visible" && context)
          void context.suspend().catch(() => {});
      });
    }
    const audio = context;
    last = performance.now();
    if (audio.state === "suspended") void audio.resume().catch(() => {});
    const oscillator = audio.createOscillator(),
      gain = audio.createGain(),
      t = audio.currentTime,
      duration = cue === "complete" ? 0.13 : 0.055;
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(0.06, t + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    oscillator.frequency.setValueAtTime(cue === "complete" ? 660 : 520, t);
    if (cue === "complete") oscillator.frequency.setValueAtTime(880, t + 0.065);
    oscillator.connect(gain);
    gain.connect(audio.destination);
    oscillator.start(t);
    oscillator.stop(t + duration);
  } catch {
    /* Sound is optional; interaction remains usable. */
  }
}

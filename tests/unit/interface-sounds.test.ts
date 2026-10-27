import { test, expect, vi, afterEach } from "vitest";
afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});
test("audio is silent before opt-in and while hidden, muted or outside a user gesture", async () => {
  vi.resetModules();
  let created = 0,
    tones = 0;
  let preference: string | null = null;
  const documentMock = {
    visibilityState: "visible",
    addEventListener: vi.fn(),
  };
  const activation = { isActive: true };
  class Audio {
    state = "running";
    currentTime = 0;
    destination = {};
    constructor() {
      created++;
    }
    createGain() {
      return {
        gain: {
          setValueAtTime() {},
          linearRampToValueAtTime() {},
          exponentialRampToValueAtTime() {},
        },
        connect() {},
      };
    }
    createOscillator() {
      tones++;
      return {
        frequency: { setValueAtTime() {} },
        connect() {},
        start() {},
        stop() {},
      };
    }
    resume() {
      return Promise.resolve();
    }
    suspend() {
      return Promise.resolve();
    }
  }
  vi.stubGlobal("window", {
    AudioContext: Audio,
    localStorage: {
      getItem: () => preference,
      setItem: (_: string, v: string) => {
        preference = v;
      },
    },
  });
  vi.stubGlobal("document", documentMock);
  vi.stubGlobal("navigator", { userActivation: activation });
  const s = await import("@/lib/interface-sounds");
  expect(s.getInterfaceSoundsEnabled()).toBe(false);
  s.playInterfaceSound("select");
  expect(created).toBe(0);
  s.setInterfaceSoundsEnabled(true);
  expect(created).toBe(0);
  s.playInterfaceSound("select");
  expect(created).toBe(1);
  expect(tones).toBe(1);
  s.playInterfaceSound("select");
  expect(tones).toBe(1);
  vi.spyOn(performance, "now").mockReturnValue(performance.now() + 1000);
  documentMock.visibilityState = "hidden";
  s.playInterfaceSound("complete");
  documentMock.visibilityState = "visible";
  activation.isActive = false;
  s.playInterfaceSound("complete");
  activation.isActive = true;
  s.setInterfaceSoundsEnabled(false);
  s.playInterfaceSound("complete");
  expect(tones).toBe(1);
});
test("unsupported audio or blocked storage never breaks the action", async () => {
  vi.resetModules();
  vi.stubGlobal("window", {
    localStorage: {
      getItem() {
        throw Error("denied");
      },
      setItem() {
        throw Error("denied");
      },
    },
  });
  vi.stubGlobal("document", { visibilityState: "visible" });
  vi.stubGlobal("navigator", { userActivation: { isActive: true } });
  const s = await import("@/lib/interface-sounds");
  expect(() => {
    s.setInterfaceSoundsEnabled(true);
    s.playInterfaceSound("complete");
    s.setInterfaceSoundsEnabled(false);
  }).not.toThrow();
});

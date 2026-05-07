// ─────────────────────────────────────────────────────────────────────────────
// FILE: src/hooks/useGoogleTTS.ts
// ─────────────────────────────────────────────────────────────────────────────
// Drop-in replacement for browser SpeechSynthesis.
// Calls your NestJS /tts/synthesize → plays MP3 via AudioContext.
// AudioContext gives instant playback, no browser voice download lag.
// ─────────────────────────────────────────────────────────────────────────────
import { useRef, useCallback } from "react";
import { BASE_URL } from "../APIs/APIs";

interface SpeakOptions {
  voiceId: string;
  speakingRate?: number; // 0.75 slow (good for learners) | 1.0 normal | 1.15 fast
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (err: Error) => void;
}

interface UseGoogleTTSReturn {
  speak: (text: string, options: SpeakOptions) => Promise<void>;
  stop: () => void;
  isSpeaking: () => boolean;
}

export function useGoogleTTS(): UseGoogleTTSReturn {
  // AudioContext persists across renders — create once
  const audioCtxRef = useRef<AudioContext | null>(null);
  const sourceRef = useRef<AudioBufferSourceNode | null>(null);
  const isSpeakingRef = useRef(false);

  // Lazily create AudioContext (browser requires user gesture first)
  const getAudioContext = (): AudioContext => {
    if (!audioCtxRef.current || audioCtxRef.current.state === "closed") {
      audioCtxRef.current = new AudioContext();
    }
    // Resume if suspended (browser autoplay policy)
    if (audioCtxRef.current.state === "suspended") {
      audioCtxRef.current.resume();
    }
    return audioCtxRef.current;
  };

  const stop = useCallback(() => {
    try {
      sourceRef.current?.stop();
      sourceRef.current?.disconnect();
    } catch {
      // already stopped
    }
    sourceRef.current = null;
    isSpeakingRef.current = false;
  }, []);

  const speak = useCallback(
    async (text: string, options: SpeakOptions): Promise<void> => {
      const { voiceId, speakingRate = 1.0, onStart, onEnd, onError } = options;

      // Stop any current speech first
      stop();

      try {
        // ── 1. Fetch MP3 from NestJS backend ──────────────────────────────
        const response = await fetch(`${BASE_URL}/tts/synthesize`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text, voiceId, speakingRate }),
        });

        if (!response.ok) {
          throw new Error(`TTS API error: ${response.status}`);
        }

        // ── 2. Decode MP3 → AudioBuffer ───────────────────────────────────
        const arrayBuffer = await response.arrayBuffer();
        const audioCtx = getAudioContext();
        const audioBuffer = await audioCtx.decodeAudioData(arrayBuffer);

        // ── 3. Play via AudioContext (zero latency, no browser quirks) ────
        const source = audioCtx.createBufferSource();
        source.buffer = audioBuffer;
        source.connect(audioCtx.destination);
        sourceRef.current = source;

        source.onended = () => {
          isSpeakingRef.current = false;
          sourceRef.current = null;
          onEnd?.();
        };

        isSpeakingRef.current = true;
        onStart?.();
        source.start(0);
      } catch (err) {
        isSpeakingRef.current = false;
        const error = err instanceof Error ? err : new Error(String(err));
        console.error("[useGoogleTTS] Error:", error.message);
        onError?.(error);
      }
    },
    [stop],
  );

  const isSpeaking = useCallback(() => isSpeakingRef.current, []);

  return { speak, stop, isSpeaking };
}
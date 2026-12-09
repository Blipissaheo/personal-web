import { useEffect, useRef, useState, type MutableRefObject } from 'react';
import { AmbienceEngine } from '@/lib/ambience';

export function useAmbience(progressRef: MutableRefObject<number>): {
  enabled: boolean;
  toggle: () => void;
} {
  const [enabled, setEnabled] = useState(true);
  const enabledRef = useRef(true);
  const engineRef = useRef<AmbienceEngine | null>(null);

  const toggle = () => {
    setEnabled((current) => {
      enabledRef.current = !current;
      return !current;
    });
  };

  useEffect(() => {
    if (!enabled) return;
    const engine = engineRef.current ?? new AmbienceEngine();
    engineRef.current = engine;
    engine.setEnabled(true);
    engine.setScene(progressRef.current);
    const interval = window.setInterval(() => engine.setScene(progressRef.current), 300);
    return () => {
      window.clearInterval(interval);
      engine.setEnabled(false);
    };
  }, [enabled, progressRef]);

  useEffect(() => {
    if (!enabled) return;
    // Browsers block audio until a gesture: retry on the first permitted interaction.
    const unlock = () => {
      const engine = engineRef.current;
      if (!engine || !enabledRef.current) return;
      engine.setEnabled(true);
      engine.setScene(progressRef.current);
    };
    const events: (keyof WindowEventMap)[] = ['pointerdown', 'touchstart', 'keydown', 'wheel'];
    events.forEach((event) => window.addEventListener(event, unlock, { once: true, passive: true }));
    return () => events.forEach((event) => window.removeEventListener(event, unlock));
  }, [enabled, progressRef]);

  useEffect(() => {
    return () => engineRef.current?.dispose();
  }, []);

  return { enabled, toggle };
}

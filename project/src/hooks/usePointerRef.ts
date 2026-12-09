import { useEffect, useRef, type MutableRefObject } from 'react';

export interface PointerState {
  x: number;
  y: number;
  clientX: number;
  clientY: number;
  pressCount: number;
}

export function usePointerRef(): MutableRefObject<PointerState> {
  const pointer = useRef<PointerState>({ x: 0, y: 0, clientX: -1, clientY: -1, pressCount: 0 });

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      const state = pointer.current;
      const { innerWidth, innerHeight } = window;
      state.x = (event.clientX / innerWidth) * 2 - 1;
      state.y = -((event.clientY / innerHeight) * 2 - 1);
      state.clientX = event.clientX;
      state.clientY = event.clientY;
    };
    const onPress = () => {
      pointer.current.pressCount += 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onPress, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onPress);
    };
  }, []);

  return pointer;
}

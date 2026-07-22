import { useEffect, useState } from "react";
import { WORKERS, type Worker } from "./mock";

export function useLiveWorkers() {
  const [workers, setWorkers] = useState<Worker[]>(WORKERS);
  useEffect(() => {
    const id = setInterval(() => {
      setWorkers(prev => prev.map(w => {
        let nx = w.x + w.vx;
        let ny = w.y + w.vy;
        let vx = w.vx, vy = w.vy;
        if (nx < 5 || nx > 95) { vx = -vx; nx = w.x + vx; }
        if (ny < 6 || ny > 92) { vy = -vy; ny = w.y + vy; }
        return { ...w, x: nx, y: ny, vx, vy };
      }));
    }, 900);
    return () => clearInterval(id);
  }, []);
  return workers;
}

export function useTicker(intervalMs = 1500) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setN(x => x + 1), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
  return n;
}

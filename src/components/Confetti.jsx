import { useMemo } from 'react';

function Confetti({ active = false, fullScreen = false, burst = false }) {
  const count = fullScreen ? 80 : 24;
  const items = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        delay: `${Math.random() * 0.55}s`,
        duration: `${1.2 + Math.random() * 1.35}s`,
        drift: `${-36 + Math.random() * 72}px`,
        rotate: `${340 + Math.random() * 520}deg`,
        sizeW: `${6 + Math.random() * 6}px`,
        sizeH: `${10 + Math.random() * 10}px`
      })),
    [count]
  );
  const bursts = new Array(14).fill(null);

  if (!active) return null;

  return (
    <div className={`confetti ${fullScreen ? 'confetti--fullscreen' : ''}`} aria-hidden="true">
      {burst && (
        <div className="confetti-burst">
          <span className="confetti-burst-ring" />
          <span className="confetti-burst-core" />
          {bursts.map((_, i) => (
            <span key={`b-${i}`} className="confetti-burst-ray" style={{ '--i': i }} />
          ))}
        </div>
      )}
      {items.map((item, i) => (
        <span
          key={item.id}
          className="confetti-piece"
          style={{
            '--i': i,
            '--left': item.left,
            '--delay': item.delay,
            '--duration': item.duration,
            '--drift': item.drift,
            '--rotate': item.rotate,
            '--w': item.sizeW,
            '--h': item.sizeH
          }}
        />
      ))}
    </div>
  );
}

export default Confetti;

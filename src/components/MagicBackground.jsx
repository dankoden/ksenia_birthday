const animals = ['🦁', '🐘', '🦒', '🐼', '🐵', '🦓'];
const sparkles = new Array(12).fill(null);
const balloons = ['🎈', '🎈', '🎈', '🎈'];

function MagicBackground({ variant = 'start' }) {
  return (
    <div className={`magic-bg magic-bg--${variant}`} aria-hidden="true">
      <div className="magic-gradient-layer" />
      <div className="magic-clouds" />
      <div className="magic-stars">
        {sparkles.map((_, i) => (
          <span key={`s-${i}`} className="sparkle" style={{ '--i': i }}>
            ✨
          </span>
        ))}
      </div>
      <div className="magic-balloons">
        {balloons.map((balloon, i) => (
          <span key={`b-${i}`} className="balloon" style={{ '--i': i }}>
            {balloon}
          </span>
        ))}
      </div>
      <div className="magic-animals">
        {animals.map((animal, i) => (
          <span key={`a-${i}`} className="animal" style={{ '--i': i }}>
            {animal}
          </span>
        ))}
      </div>
    </div>
  );
}

export default MagicBackground;

import { useMemo } from "react";

const StarBackground = () => {
  // Fewer stars than before, but visually just as dense — CSS animations
  // mean the browser can composite these on the GPU instead of Framer
  // Motion re-calculating 250+ elements on the JS thread every frame.
  const stars = useMemo(() => {
    return Array.from({ length: 180 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: (Math.random() * 2.2 + 1).toFixed(2),
      delay: (Math.random() * 5).toFixed(2),
      duration: (2 + Math.random() * 4).toFixed(2),
    }));
  }, []);

  const shootingStars = useMemo(() => {
    return Array.from({ length: 5 }, (_, i) => ({
      id: i,
      top: Math.random() * 55,
      delay: (i * 5 + Math.random() * 3).toFixed(2),
    }));
  }, []);

  return (
    <div className="starContainer">
      {/* Stars — pure CSS keyframe animation, no JS per-frame work */}
      {stars.map((star) => (
        <span
          key={star.id}
          className="star"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            "--dur": `${star.duration}s`,
            "--delay": `${star.delay}s`,
          }}
        />
      ))}

      {/* Moon */}
      <div className="moon" />

      {/* Shooting stars — also pure CSS now */}
      {shootingStars.map((star) => (
        <div
          key={star.id}
          className="shootingStar"
          style={{
            top: `${star.top}%`,
            "--delay": `${star.delay}s`,
          }}
        />
      ))}
    </div>
  );
};

export default StarBackground;

import { useEffect, useState } from "react";

export const MouseTrail = () => {
  const [trail, setTrail] = useState<{ x: number; y: number; id: number }[]>([]);

  useEffect(() => {
    let idCounter = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const newPoint = {
        x: e.clientX,
        y: e.clientY,
        id: idCounter++,
      };

      setTrail((prev) => [...prev.slice(-8), newPoint]);
    };

    window.addEventListener("mousemove", handleMouseMove);

    const interval = setInterval(() => {
      setTrail((prev) => prev.slice(1));
    }, 50);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {trail.map((point, index) => (
        <div
          key={point.id}
          className="absolute rounded-full"
          style={{
            left: point.x,
            top: point.y,
            width: `${20 - index * 2}px`,
            height: `${20 - index * 2}px`,
            background: `radial-gradient(circle, 
              hsl(${197 + index * 10}, 100%, ${50 + index * 5}%) 0%, 
              hsl(${260 - index * 10}, 60%, ${55 + index * 5}%) 100%)`,
            opacity: 0.3 - index * 0.03,
            transform: "translate(-50%, -50%)",
            transition: "all 0.1s ease-out",
            filter: "blur(4px)",
          }}
        />
      ))}
    </div>
  );
};

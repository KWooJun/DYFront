"use client";

export default function AnimatedBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0" style={{ pointerEvents: "none" }}>
        {Array.from({ length: 12 }, (_, index) => {
          const row = Math.floor(index / 3);
          const col = index % 5;
          const randomX = ((index * 7) % 10) - 5;
          const randomY = ((index * 11) % 10) - 5;
          const size = 50 + (index % 4) * 15;
          const rotation = (index * 17) % 360;
          const opacity = 0.3 + (index % 3) * 0.05;
          const delay = (index * 0.3) % 4;
          const duration = 6 + (index % 3) * 2;

          return (
            <div
              key={index}
              className="absolute"
              style={{
                left: `${10 + col * 20 + randomX}%`,
                top: `${5 + row * 22 + randomY}%`,
                animation: `logoFloat${
                  index % 4
                } ${duration}s ease-in-out infinite`,
                animationDelay: `${delay}s`,
                transform: `rotate(${rotation}deg)`,
                opacity: opacity,
              }}
            >
              <div
                style={{
                  animation: `logoPulse ${
                    4 + (index % 2) * 2
                  }s ease-in-out infinite alternate`,
                }}
              >
                <div
                  style={{
                    width: `${size}px`,
                    height: `${size}px`,
                    borderRadius: "50%",
                    border: `3px solid rgba(229, 231, 235, 0.3)`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at 20% 80%, rgba(255,255,255,0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(255,255,255,0.08) 0%, transparent 50%),
            linear-gradient(135deg,
              rgba(0,0,0,0.05) 0%,
              rgba(255,255,255,0.03) 30%,
              rgba(0,0,0,0.08) 60%,
              rgba(255,255,255,0.05) 100%
            )
          `,
        }}
      />

      <div
        className="absolute -inset-full"
        style={{
          background:
            "linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.05) 50%, transparent 70%)",
          animation: "lightSweep 16s ease-in-out infinite",
        }}
      />

      <style jsx>{`
        @keyframes logoFloat0 {
          0%,
          100% {
            transform: translateY(0px) translateX(0px) rotate(0deg) scale(1);
          }
          25% {
            transform: translateY(-15px) translateX(8px) rotate(5deg) scale(1.1);
          }
          50% {
            transform: translateY(8px) translateX(-5px) rotate(-3deg) scale(0.9);
          }
          75% {
            transform: translateY(-5px) translateX(10px) rotate(2deg)
              scale(1.05);
          }
        }

        @keyframes logoFloat1 {
          0%,
          100% {
            transform: translateX(0px) translateY(0px) rotate(0deg) scale(1);
          }
          33% {
            transform: translateX(12px) translateY(-8px) rotate(-8deg)
              scale(1.15);
          }
          66% {
            transform: translateX(-8px) translateY(5px) rotate(10deg)
              scale(0.85);
          }
        }

        @keyframes logoFloat2 {
          0%,
          100% {
            transform: translateY(0px) translateX(0px) rotate(0deg) scale(1);
          }
          20% {
            transform: translateY(-10px) translateX(-8px) rotate(15deg)
              scale(1.08);
          }
          40% {
            transform: translateY(5px) translateX(12px) rotate(-5deg)
              scale(0.95);
          }
          60% {
            transform: translateY(-3px) translateX(-5px) rotate(8deg)
              scale(1.12);
          }
          80% {
            transform: translateY(8px) translateX(8px) rotate(-10deg)
              scale(0.88);
          }
        }

        @keyframes logoFloat3 {
          0%,
          100% {
            transform: translateX(0px) translateY(0px) rotate(0deg) scale(1);
          }
          50% {
            transform: translateX(-10px) translateY(-12px) rotate(20deg)
              scale(1.2);
          }
        }

        @keyframes logoPulse {
          0% {
            opacity: 0.3;
            filter: blur(0px);
            transform: scale(1);
          }
          100% {
            opacity: 0.9;
            filter: blur(0.5px);
            transform: scale(1.05);
          }
        }

        @keyframes lightSweep {
          0% {
            transform: translateX(-100%) translateY(-100%) rotate(45deg);
            opacity: 0;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translateX(100%) translateY(100%) rotate(45deg);
            opacity: 0;
          }
        }

        @media (max-width: 768px) {
          .logo-container {
            transform: scale(0.7);
          }
        }
      `}</style>
    </div>
  );
}

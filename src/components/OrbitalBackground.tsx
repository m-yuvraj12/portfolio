interface OrbProps {
  color: string;
  size: number;
  top: string;
  left: string;
  duration: number;
  delay: number;
}

function Orb({ color, size, top, left, duration, delay }: OrbProps) {
  return (
    <div
      style={{
        position: 'absolute',
        width: size,
        height: size,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${color}, transparent 70%)`,
        filter: 'blur(60px)',
        opacity: 0.4,
        top: top,
        left: left,
        animation: `drift ${duration}s infinite ease-in-out ${delay}s`,
      }}
    />
  );
}

export default function OrbitalBackground() {
  const orbs: OrbProps[] = [
    { color: 'rgba(0, 255, 255, 0.5)', size: 300, top: '10%', left: '20%', duration: 10, delay: 0 },
    { color: 'rgba(255, 170, 0, 0.5)', size: 250, top: '60%', left: '70%', duration: 14, delay: 1 },
    { color: 'rgba(0, 255, 255, 0.3)', size: 200, top: '40%', left: '40%', duration: 12, delay: 2 },
    { color: 'rgba(255, 170, 0, 0.4)', size: 280, top: '80%', left: '10%', duration: 16, delay: 0.5 },
    { color: 'rgba(0, 255, 255, 0.4)', size: 220, top: '20%', left: '80%', duration: 11, delay: 3 },
    { color: 'rgba(255, 170, 0, 0.3)', size: 260, top: '50%', left: '50%', duration: 15, delay: 1.5 },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {orbs.map((orb, i) => (
        <Orb key={i} {...orb} />
      ))}
    </div>
  );
}

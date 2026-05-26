export default function ProgressRing({ value, color }) {
  const background = `conic-gradient(${color} ${value * 3.6}deg, #e5e7eb 0deg)`;

  return (
    <div className="progress-ring" style={{ background }}>
      <span>{value}%</span>
    </div>
  );
}

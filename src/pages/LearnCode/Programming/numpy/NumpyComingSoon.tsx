import { useEffect, useState } from "react";

const NumpyComingSoonBanner = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: "00",
    hrs: "00",
    min: "00",
    sec: "00",
  });

  const pad = (n: number) =>
    String(Math.max(0, Math.floor(n))).padStart(2, "0");

  useEffect(() => {
    const launch = new Date();
    launch.setDate(launch.getDate() + 21);

    const tick = () => {
      const diff = launch.getTime() - Date.now();
      if (diff <= 0) return;
      setTimeLeft({
        days: pad(diff / 86400000),
        hrs: pad((diff % 86400000) / 3600000),
        min: pad((diff % 3600000) / 60000),
        sec: pad((diff % 60000) / 1000),
      });
    };

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const msgs = [
    "🔢 NumPy is almost here",
    "✦ Blazing fast array operations coming soon",
    "📐 Linear algebra. Fourier transforms. All of it",
    "✦ Our team is crunching the numbers",
    "🔢 n-dimensional arrays. Infinite possibilities",
    "✦ The math behind modern science — almost ready",
    "📐 Handcrafted. Optimized. Worth the wait",
    "✦ Stay close — launch is near",
  ];

  const units = [
    { val: timeLeft.days, label: "Days" },
    { val: timeLeft.hrs, label: "Hrs" },
    { val: timeLeft.min, label: "Min" },
    { val: timeLeft.sec, label: "Sec" },
  ];

  return (
    <div className="w-full overflow-hidden" style={{ background: "#0a1628" }}>
      {/* Top row */}
      <div
        className="flex items-center justify-between px-5 py-2.5 gap-3"
        style={{ borderBottom: "0.5px solid #1a3a5c" }}
      >
        {/* Left */}
        <div className="flex items-center gap-2.5 shrink-0">
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{
              background: "#4da6ff",
              animation: "np-pulse-dot 1.4s ease-in-out infinite",
            }}
          />
          <span
            style={{
              animation: "np-bounce 1.8s ease-in-out infinite",
              display: "inline-block",
              fontSize: 20,
            }}
          >
            🔢
          </span>
          <span
            className="text-xs font-medium tracking-widest uppercase px-2.5 py-0.5 rounded-full"
            style={{
              background: "#0f2744",
              border: "0.5px solid #1e4d80",
              color: "#4da6ff",
            }}
          >
            Coming Soon
          </span>
        </div>

        {/* Center shimmer text */}
        <div className="flex-1 flex items-center justify-center overflow-hidden">
          <span
            className="text-sm font-medium whitespace-nowrap tracking-wide"
            style={{
              background:
                "linear-gradient(90deg,#4da6ff 0%,#a8d4ff 40%,#fff 50%,#a8d4ff 60%,#4da6ff 100%)",
              backgroundSize: "200% auto",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              animation: "np-shimmer 3s linear infinite",
            }}
          >
            Powerful N-dimensional arrays are on their way — stay tuned
          </span>
        </div>

        {/* Right countdown */}
        <div className="flex items-center gap-1.5 shrink-0">
          {units.map((u, i) => (
            <div key={u.label} className="flex items-center gap-1.5">
              <div
                className="flex flex-col items-center rounded-md px-2 py-1 min-w-9"
                style={{
                  background: "#0f2744",
                  border: "0.5px solid #1e4d80",
                }}
              >
                <span
                  className="text-sm font-medium leading-none"
                  style={{ color: "#a8d4ff" }}
                >
                  {u.val}
                </span>
                <span
                  className="text-[9px] uppercase tracking-widest mt-0.5"
                  style={{ color: "#4da6ff" }}
                >
                  {u.label}
                </span>
              </div>
              {i < units.length - 1 && (
                <span
                  className="text-sm font-medium mb-1.5"
                  style={{ color: "#1e4d80" }}
                >
                  :
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Scrolling ticker */}
      <div
        className="overflow-hidden flex items-center"
        style={{ height: 28, background: "#070f1a" }}
      >
        <div
          className="flex whitespace-nowrap"
          style={{ animation: "np-marquee 22s linear infinite" }}
        >
          {[...msgs, ...msgs].map((m, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-2 px-8 text-xs tracking-widest"
              style={{ color: "#4da6ff" }}
            >
              {m}
              <span style={{ color: "#1e4d80", fontSize: 16 }}>·</span>
            </span>
          ))}
        </div>
      </div>

      {/* Keyframes */}
      <style>{`
        @keyframes np-marquee { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
        @keyframes np-pulse-dot { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.4;transform:scale(.7)} }
        @keyframes np-shimmer { 0%{background-position:200% center} 100%{background-position:-200% center} }
        @keyframes np-bounce { 0%,100%{transform:translateY(0) rotate(-3deg)} 50%{transform:translateY(-4px) rotate(3deg)} }
      `}</style>
    </div>
  );
};

export default NumpyComingSoonBanner;
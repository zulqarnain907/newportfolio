import { useEffect, useState } from "react";

const PandasComingSoonBanner = () => {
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
    "🐼 Pandas is almost here",
    "✦ Built with love by our team",
    "🌿 Something fresh is growing",
    "✦ The best things take time",
    "🐼 Our engineers are putting finishing touches",
    "✦ Stay close — you won't want to miss this",
    "🌿 Handcrafted. Polished. Almost ready",
    "✦ Join the waitlist below",
  ];

  const units = [
    { val: timeLeft.days, label: "Days" },
    { val: timeLeft.hrs, label: "Hrs" },
    { val: timeLeft.min, label: "Min" },
    { val: timeLeft.sec, label: "Sec" },
  ];

  return (
    <div className="w-full overflow-hidden" style={{ background: "#0d2818" }}>
      {/* Top row */}
      <div
        className="flex items-center justify-between px-5 py-2.5 gap-3"
        style={{ borderBottom: "0.5px solid #1f4a2e" }}
      >
        {/* Left */}
        <div className="flex items-center gap-2.5 shrink-0">
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{
              background: "#52b788",
              animation: "pulse-dot 1.4s ease-in-out infinite",
            }}
          />
          <span
            style={{ animation: "bounce-panda 1.8s ease-in-out infinite", display: "inline-block", fontSize: 22 }}
          >
            🐼
          </span>
          <span
            className="text-xs font-medium tracking-widest uppercase px-2.5 py-0.5 rounded-full"
            style={{
              background: "#1a3d26",
              border: "0.5px solid #2d6a4f",
              color: "#52b788",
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
                "linear-gradient(90deg,#52b788 0%,#b7e4c7 40%,#fff 50%,#b7e4c7 60%,#52b788 100%)",
              backgroundSize: "200% auto",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              animation: "shimmer 3s linear infinite",
            }}
          >
            Something big is being built — the wait will be worth it
          </span>
        </div>

        {/* Right countdown */}
        <div className="flex items-center gap-1.5 shrink-0">
          {units.map((u, i) => (
            <div key={u.label} className="flex items-center gap-1.5">
              <div
                className="flex flex-col items-center rounded-md px-2 py-1 min-w-9"
                style={{ background: "#1a3d26", border: "0.5px solid #2d6a4f" }}
              >
                <span
                  className="text-sm font-medium leading-none"
                  style={{ color: "#b7e4c7" }}
                >
                  {u.val}
                </span>
                <span
                  className="text-[9px] uppercase tracking-widest mt-0.5"
                  style={{ color: "#52b788" }}
                >
                  {u.label}
                </span>
              </div>
              {i < units.length - 1 && (
                <span className="text-sm font-medium mb-1.5" style={{ color: "#2d6a4f" }}>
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
        style={{ height: 28, background: "#0a1f12" }}
      >
        <div
          className="flex whitespace-nowrap"
          style={{ animation: "marquee 22s linear infinite" }}
        >
          {[...msgs, ...msgs].map((m, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-2 px-8 text-xs tracking-widest"
              style={{ color: "#52b788" }}
            >
              {m}
              <span style={{ color: "#2d6a4f", fontSize: 16 }}>·</span>
            </span>
          ))}
        </div>
      </div>

      {/* Keyframe styles */}
      <style>{`
        @keyframes marquee { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
        @keyframes pulse-dot { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.4;transform:scale(.7)} }
        @keyframes shimmer { 0%{background-position:200% center} 100%{background-position:-200% center} }
        @keyframes bounce-panda { 0%,100%{transform:translateY(0) rotate(-3deg)} 50%{transform:translateY(-4px) rotate(3deg)} }
      `}</style>
    </div>
  );
};

export default PandasComingSoonBanner;
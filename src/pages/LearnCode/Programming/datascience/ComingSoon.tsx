import { useEffect, useState } from "react";

const DataScienceComingSoonBanner = () => {
  const [timeLeft, setTimeLeft] = useState({ days: "00", hrs: "00", min: "00", sec: "00" });

  const pad = (n: number) => String(Math.max(0, Math.floor(n))).padStart(2, "0");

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
    "📊 Data Science tutorials are almost here",
    "✦ From raw data to powerful insights",
    "📊 ML. Statistics. Visualization — all in one place",
    "✦ Our data scientists are prepping your curriculum",
    "📊 Pandas. Scikit-learn. TensorFlow — covered",
    "✦ Turn numbers into decisions",
    "📊 Handcrafted. Insight-driven. Worth the wait",
    "✦ Your data journey begins soon",
  ];

  const units = [
    { val: timeLeft.days, label: "Days" },
    { val: timeLeft.hrs, label: "Hrs" },
    { val: timeLeft.min, label: "Min" },
    { val: timeLeft.sec, label: "Sec" },
  ];

  return (
    <div className="w-full overflow-hidden" style={{ background: "#0f0a1e" }}>
      <div
        className="flex items-center justify-between px-5 py-2.5 gap-3"
        style={{ borderBottom: "0.5px solid #2d1f5e" }}
      >
        <div className="flex items-center gap-2.5 shrink-0">
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: "#a78bfa", animation: "ds-pulse 1.4s ease-in-out infinite" }}
          />
          <span style={{ animation: "ds-bounce 1.8s ease-in-out infinite", display: "inline-block", fontSize: 20 }}>
            📊
          </span>
          <span
            className="text-xs font-medium tracking-widest uppercase px-2.5 py-0.5 rounded-full"
            style={{ background: "#1a1035", border: "0.5px solid #4c3599", color: "#a78bfa" }}
          >
            Coming Soon
          </span>
        </div>

        <div className="flex-1 flex items-center justify-center overflow-hidden">
          <span
            className="text-sm font-medium whitespace-nowrap tracking-wide"
            style={{
              background: "linear-gradient(90deg,#a78bfa 0%,#ddd6fe 40%,#fff 50%,#ddd6fe 60%,#a78bfa 100%)",
              backgroundSize: "200% auto",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              animation: "ds-shimmer 3s linear infinite",
            }}
          >
            Uncover patterns. Tell stories with data. Your science starts soon
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {units.map((u, i) => (
            <div key={u.label} className="flex items-center gap-1.5">
              <div
                className="flex flex-col items-center rounded-md px-2 py-1 min-w-9"
                style={{ background: "#1a1035", border: "0.5px solid #4c3599" }}
              >
                <span className="text-sm font-medium leading-none" style={{ color: "#ddd6fe" }}>{u.val}</span>
                <span className="text-[9px] uppercase tracking-widest mt-0.5" style={{ color: "#a78bfa" }}>{u.label}</span>
              </div>
              {i < units.length - 1 && (
                <span className="text-sm font-medium mb-1.5" style={{ color: "#2d1f5e" }}>:</span>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="overflow-hidden flex items-center" style={{ height: 28, background: "#070412" }}>
        <div className="flex whitespace-nowrap" style={{ animation: "ds-marquee 22s linear infinite" }}>
          {[...msgs, ...msgs].map((m, i) => (
            <span key={i} className="inline-flex items-center gap-2 px-8 text-xs tracking-widest" style={{ color: "#a78bfa" }}>
              {m}<span style={{ color: "#2d1f5e", fontSize: 16 }}>·</span>
            </span>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes ds-marquee { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
        @keyframes ds-pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.4;transform:scale(.7)} }
        @keyframes ds-shimmer { 0%{background-position:200% center} 100%{background-position:-200% center} }
        @keyframes ds-bounce { 0%,100%{transform:translateY(0) rotate(-3deg)} 50%{transform:translateY(-4px) rotate(3deg)} }
      `}</style>
    </div>
  );
};

export default DataScienceComingSoonBanner;
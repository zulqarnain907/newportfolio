import { useEffect, useState } from "react";

const CybersecurityComingSoonBanner = () => {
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
    "🛡️ Cybersecurity tutorials are almost here",
    "✦ Firewalls. Encryption. Threat detection — all covered",
    "🛡️ Defend systems like a pro",
    "✦ Our security experts are writing your shield",
    "🛡️ SOC, SIEM, Zero Trust — real-world skills",
    "✦ Certified knowledge incoming",
    "🛡️ Handcrafted. Battle-tested. Worth the wait",
    "✦ Your digital fortress is being built",
  ];

  const units = [
    { val: timeLeft.days, label: "Days" },
    { val: timeLeft.hrs, label: "Hrs" },
    { val: timeLeft.min, label: "Min" },
    { val: timeLeft.sec, label: "Sec" },
  ];

  return (
    <div className="w-full overflow-hidden" style={{ background: "#021a0e" }}>
      <div
        className="flex items-center justify-between px-5 py-2.5 gap-3"
        style={{ borderBottom: "0.5px solid #064d25" }}
      >
        <div className="flex items-center gap-2.5 shrink-0">
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: "#4ade80", animation: "cs-pulse 1.4s ease-in-out infinite" }}
          />
          <span style={{ animation: "cs-bounce 1.8s ease-in-out infinite", display: "inline-block", fontSize: 20 }}>
            🛡️
          </span>
          <span
            className="text-xs font-medium tracking-widest uppercase px-2.5 py-0.5 rounded-full"
            style={{ background: "#032a14", border: "0.5px solid #086e32", color: "#4ade80" }}
          >
            Coming Soon
          </span>
        </div>

        <div className="flex-1 flex items-center justify-center overflow-hidden">
          <span
            className="text-sm font-medium whitespace-nowrap tracking-wide"
            style={{
              background: "linear-gradient(90deg,#4ade80 0%,#bbf7d0 40%,#fff 50%,#bbf7d0 60%,#4ade80 100%)",
              backgroundSize: "200% auto",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              animation: "cs-shimmer 3s linear infinite",
            }}
          >
            Your ultimate cybersecurity roadmap is being forged — launching soon
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {units.map((u, i) => (
            <div key={u.label} className="flex items-center gap-1.5">
              <div
                className="flex flex-col items-center rounded-md px-2 py-1 min-w-9"
                style={{ background: "#032a14", border: "0.5px solid #086e32" }}
              >
                <span className="text-sm font-medium leading-none" style={{ color: "#bbf7d0" }}>{u.val}</span>
                <span className="text-[9px] uppercase tracking-widest mt-0.5" style={{ color: "#4ade80" }}>{u.label}</span>
              </div>
              {i < units.length - 1 && (
                <span className="text-sm font-medium mb-1.5" style={{ color: "#064d25" }}>:</span>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="overflow-hidden flex items-center" style={{ height: 28, background: "#010f07" }}>
        <div className="flex whitespace-nowrap" style={{ animation: "cs-marquee 22s linear infinite" }}>
          {[...msgs, ...msgs].map((m, i) => (
            <span key={i} className="inline-flex items-center gap-2 px-8 text-xs tracking-widest" style={{ color: "#4ade80" }}>
              {m}<span style={{ color: "#064d25", fontSize: 16 }}>·</span>
            </span>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes cs-marquee { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
        @keyframes cs-pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.4;transform:scale(.7)} }
        @keyframes cs-shimmer { 0%{background-position:200% center} 100%{background-position:-200% center} }
        @keyframes cs-bounce { 0%,100%{transform:translateY(0) rotate(-3deg)} 50%{transform:translateY(-4px) rotate(3deg)} }
      `}</style>
    </div>
  );
};

export default CybersecurityComingSoonBanner;
import { useEffect, useState } from "react";

const EthicalHackingComingSoonBanner = () => {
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
    "💀 Ethical Hacking course is almost here",
    "✦ Learn to think like a hacker — legally",
    "💀 Penetration testing. Recon. Exploitation — all covered",
    "✦ Our experts are writing your attack playbook",
    "💀 CTF challenges and real-world labs incoming",
    "✦ White hat skills that get you hired",
    "💀 Handcrafted. Dangerous knowledge. Worth the wait",
    "✦ Access granted — soon",
  ];

  const units = [
    { val: timeLeft.days, label: "Days" },
    { val: timeLeft.hrs, label: "Hrs" },
    { val: timeLeft.min, label: "Min" },
    { val: timeLeft.sec, label: "Sec" },
  ];

  return (
    <div className="w-full overflow-hidden" style={{ background: "#1a0505" }}>
      <div
        className="flex items-center justify-between px-5 py-2.5 gap-3"
        style={{ borderBottom: "0.5px solid #4a1010" }}
      >
        <div className="flex items-center gap-2.5 shrink-0">
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: "#f87171", animation: "eh-pulse 1.4s ease-in-out infinite" }}
          />
          <span style={{ animation: "eh-bounce 1.8s ease-in-out infinite", display: "inline-block", fontSize: 20 }}>
            💀
          </span>
          <span
            className="text-xs font-medium tracking-widest uppercase px-2.5 py-0.5 rounded-full"
            style={{ background: "#2a0808", border: "0.5px solid #6a1515", color: "#f87171" }}
          >
            Coming Soon
          </span>
        </div>

        <div className="flex-1 flex items-center justify-center overflow-hidden">
          <span
            className="text-sm font-medium whitespace-nowrap tracking-wide"
            style={{
              background: "linear-gradient(90deg,#f87171 0%,#fca5a5 40%,#fff 50%,#fca5a5 60%,#f87171 100%)",
              backgroundSize: "200% auto",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              animation: "eh-shimmer 3s linear infinite",
            }}
          >
            Hack the planet — ethically. Your complete hacking guide drops soon
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {units.map((u, i) => (
            <div key={u.label} className="flex items-center gap-1.5">
              <div
                className="flex flex-col items-center rounded-md px-2 py-1 min-w-9"
                style={{ background: "#2a0808", border: "0.5px solid #6a1515" }}
              >
                <span className="text-sm font-medium leading-none" style={{ color: "#fca5a5" }}>{u.val}</span>
                <span className="text-[9px] uppercase tracking-widest mt-0.5" style={{ color: "#f87171" }}>{u.label}</span>
              </div>
              {i < units.length - 1 && (
                <span className="text-sm font-medium mb-1.5" style={{ color: "#4a1010" }}>:</span>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="overflow-hidden flex items-center" style={{ height: 28, background: "#0f0202" }}>
        <div className="flex whitespace-nowrap" style={{ animation: "eh-marquee 22s linear infinite" }}>
          {[...msgs, ...msgs].map((m, i) => (
            <span key={i} className="inline-flex items-center gap-2 px-8 text-xs tracking-widest" style={{ color: "#f87171" }}>
              {m}<span style={{ color: "#4a1010", fontSize: 16 }}>·</span>
            </span>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes eh-marquee { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
        @keyframes eh-pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.4;transform:scale(.7)} }
        @keyframes eh-shimmer { 0%{background-position:200% center} 100%{background-position:-200% center} }
        @keyframes eh-bounce { 0%,100%{transform:translateY(0) rotate(-3deg)} 50%{transform:translateY(-4px) rotate(3deg)} }
      `}</style>
    </div>
  );
};

export default EthicalHackingComingSoonBanner;
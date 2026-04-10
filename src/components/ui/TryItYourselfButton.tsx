import { Play } from "lucide-react";

export const TryItYourselButton = () => {     
    return (<button style={{
          background: "linear-gradient(135deg, #059669, #10b981)",
          color: "#fff",
          border: "none",
          borderRadius: 7,
          padding: "7px 18px",
          fontWeight: 600,
          fontSize: 13,
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          gap: 6,
          boxShadow: "0 2px 8px #10b98140",
          transition: "opacity .15s",
        }}>
          <Play size={14} fill="white" /> Try it Yourself »
        </button>)}
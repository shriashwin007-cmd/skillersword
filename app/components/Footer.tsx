export default function Footer() {
  return (
    <footer style={{ position: "relative", zIndex: 1, padding: "48px 0 calc(48px + env(safe-area-inset-bottom,0px))", borderTop: "1px solid rgba(255,255,255,0.08)", color: "rgba(248,251,255,0.42)" }}>
      <div className="wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://res.cloudinary.com/dysoq8l4d/image/upload/v1782143573/Skiller_Zone_Logo_d868ms.png"
            alt="Skiller✦Sword"
            style={{ height: 40, width: "auto", objectFit: "contain", filter: "drop-shadow(0 0 8px rgba(232,16,42,0.4))" }}
          />
          <div>
            <b style={{ color: "#f8fbff", fontFamily: "Orbitron, sans-serif", letterSpacing: "0.08em" }}>SKILLER✦SWORD</b>
            <br />Play Beyond Limits.
          </div>
        </div>
        <div>© {new Date().getFullYear()} Skiller✦Sword Luxury Gaming Lounge · Chennai</div>
      </div>
    </footer>
  );
}

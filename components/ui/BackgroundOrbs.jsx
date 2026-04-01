"use client";

export default function BackgroundOrbs() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Indigo orb — top-left */}
      <div
        className="absolute -left-28 -top-28 h-[500px] w-[500px] animate-drift rounded-full"
        style={{ background: "rgba(99,102,241,0.13)", filter: "blur(120px)", animationDuration: "22s" }}
      />
      {/* Violet orb — bottom-right */}
      <div
        className="absolute -bottom-20 -right-20 h-[400px] w-[400px] animate-drift rounded-full"
        style={{ background: "rgba(139,92,246,0.10)", filter: "blur(120px)", animationDuration: "18s", animationDelay: "-6s" }}
      />
      {/* Cyan orb — centre */}
      <div
        className="absolute left-1/2 top-1/2 h-[300px] w-[300px] animate-drift rounded-full"
        style={{ background: "rgba(6,182,212,0.07)", filter: "blur(120px)", animationDuration: "25s", animationDelay: "-12s", transform: "translate(-50%,-50%)" }}
      />
    </div>
  );
}

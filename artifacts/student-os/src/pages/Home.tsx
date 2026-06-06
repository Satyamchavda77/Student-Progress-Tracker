import { Link } from "wouter";

const FEATURES = [
  {
    icon: "📚",
    title: "Study Tracker",
    desc: "Log every session with subject, topic, duration. Filter and search instantly.",
  },
  {
    icon: "📝",
    title: "Mock Tracker",
    desc: "Track test scores, visualize your score trend, spot patterns.",
  },
  {
    icon: "🎯",
    title: "Spaced Repetition",
    desc: "Weak topics resurface on the right day — 1 → 3 → 7 → 14 → 30 day intervals.",
  },
  {
    icon: "⚡",
    title: "XP & Levels",
    desc: "Every hour studied earns XP. Level up. Unlock badges. Stay hooked.",
  },
  {
    icon: "📊",
    title: "Analytics",
    desc: "Weekly charts, subject breakdowns, radar balance — see where time actually goes.",
  },
  {
    icon: "🔥",
    title: "Streak Tracking",
    desc: "Current and all-time streaks. The chain motivates more than any alarm.",
  },
];

const STATS = [
  { value: "10×", label: "XP per study hour" },
  { value: "5", label: "Review intervals" },
  { value: "∞", label: "Subjects tracked" },
];

export default function Home() {
  return (
    <div
      className="min-h-screen flex flex-col font-sans"
      style={{ backgroundColor: "#0F0F13", color: "#E2E8F0" }}
    >
      {/* Ambient glow */}
      <div
        className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse, rgba(124,58,237,0.15) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* Nav */}
      <nav
        className="relative z-10 flex items-center justify-between px-6 py-4 border-b"
        style={{ borderColor: "rgba(255,255,255,0.06)" }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-white text-sm"
            style={{
              background: "linear-gradient(135deg, #7C3AED 0%, #4C1D95 100%)",
              boxShadow: "0 0 16px rgba(124,58,237,0.5)",
            }}
          >
            S
          </div>
          <span className="font-bold text-lg tracking-tight text-white">StudentOS</span>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/sign-in"
            className="text-sm font-medium px-4 py-2 rounded-lg transition-colors"
            style={{ color: "rgba(255,255,255,0.6)" }}
          >
            Sign In
          </Link>
          <Link
            href="/sign-up"
            className="text-sm font-semibold px-4 py-2 rounded-lg transition-all"
            style={{
              backgroundColor: "rgba(124,58,237,0.15)",
              border: "1px solid rgba(124,58,237,0.4)",
              color: "#C4B5FD",
              boxShadow: "0 0 12px rgba(124,58,237,0.1)",
            }}
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-20 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-2"
            style={{
              backgroundColor: "rgba(124,58,237,0.12)",
              border: "1px solid rgba(124,58,237,0.25)",
              color: "#A78BFA",
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse inline-block" />
            Built for JEE · NEET · competitive exam aspirants
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
            The command center for{" "}
            <span
              className="inline-block"
              style={{
                background: "linear-gradient(135deg, #A78BFA 0%, #06B6D4 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              serious aspirants.
            </span>
          </h1>

          <p className="text-lg text-gray-400 max-w-xl mx-auto">
            Track study hours, analyze mock performance, eliminate weak topics with spaced repetition — and level up as you go.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              href="/sign-up"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-semibold text-white text-base transition-all"
              style={{
                background: "linear-gradient(135deg, #7C3AED 0%, #5B21B6 100%)",
                boxShadow: "0 0 30px rgba(124,58,237,0.35)",
              }}
            >
              Start for free →
            </Link>
            <Link
              href="/sign-in"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-medium text-sm transition-colors"
              style={{
                border: "1px solid rgba(255,255,255,0.1)",
                color: "rgba(255,255,255,0.6)",
              }}
            >
              Already have an account
            </Link>
          </div>

          {/* Stats row */}
          <div className="flex items-center justify-center gap-8 pt-6 border-t"
            style={{ borderColor: "rgba(255,255,255,0.06)" }}
          >
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-2xl font-bold text-white font-mono">{s.value}</div>
                <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Features */}
      <section className="relative z-10 px-6 pb-24 max-w-5xl mx-auto w-full">
        <h2 className="text-center text-xs font-semibold tracking-[0.2em] uppercase mb-10"
          style={{ color: "rgba(255,255,255,0.3)" }}
        >
          Everything you need to rank
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="p-5 rounded-xl transition-all duration-200 group"
              style={{
                backgroundColor: "#1C1C28",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(124,58,237,0.3)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.06)"; }}
            >
              <div className="text-2xl mb-3">{f.icon}</div>
              <h3 className="font-semibold text-white mb-1">{f.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer
        className="relative z-10 text-center text-xs py-6 border-t"
        style={{ borderColor: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.25)" }}
      >
        StudentOS Lite · Built for toppers
      </footer>
    </div>
  );
}

import { SignUp } from "@clerk/react";
import { useEffect, useState } from "react";

const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

const FEATURES = [
  { icon: "🔥", text: "Build study streaks that last" },
  { icon: "📊", text: "Know exactly where you're weak" },
  { icon: "⚡", text: "Gamified XP system keeps you hooked" },
  { icon: "🎯", text: "Smart review scheduling saves time" },
];

export default function SignUpPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { const t = requestAnimationFrame(() => setMounted(true)); return () => cancelAnimationFrame(t); }, []);

  return (
    <div
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ backgroundColor: "#0F172A", fontFamily: "'Inter', sans-serif" }}
    >
      {/* Background glow orbs */}
      <div style={{
        position: "fixed", top: "-10%", right: "-5%",
        width: "500px", height: "500px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(124,58,237,0.18) 0%, transparent 70%)",
        filter: "blur(60px)", pointerEvents: "none",
      }} />
      <div style={{
        position: "fixed", bottom: "-10%", left: "-5%",
        width: "600px", height: "600px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 70%)",
        filter: "blur(70px)", pointerEvents: "none",
      }} />
      <div style={{
        position: "fixed", top: "30%", left: "25%",
        width: "350px", height: "350px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(139,92,246,0.07) 0%, transparent 70%)",
        filter: "blur(50px)", pointerEvents: "none",
      }} />

      {/* Main card */}
      <div
        className="relative z-10 w-full max-w-5xl mx-4 flex flex-col lg:flex-row overflow-hidden"
        style={{
          borderRadius: "24px",
          background: "rgba(15,23,42,0.6)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1px solid rgba(124,58,237,0.2)",
          boxShadow: "0 0 60px rgba(124,58,237,0.12), 0 32px 80px rgba(0,0,0,0.5)",
          opacity: mounted ? 1 : 0,
          transform: mounted ? "translateY(0)" : "translateY(16px)",
          transition: "opacity 0.5s ease, transform 0.5s ease",
        }}
      >
        {/* ── Left: Branding ── */}
        <div
          className="lg:w-[46%] flex flex-col justify-between p-8 lg:p-10 relative overflow-hidden"
          style={{
            background: "linear-gradient(145deg, rgba(124,58,237,0.15) 0%, rgba(6,182,212,0.06) 100%)",
            borderRight: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          {/* Decorative orb inside left panel */}
          <div style={{
            position: "absolute", top: "-40px", right: "-40px",
            width: "240px", height: "240px", borderRadius: "50%",
            background: "radial-gradient(circle, rgba(6,182,212,0.15) 0%, transparent 70%)",
            filter: "blur(40px)", pointerEvents: "none",
          }} />

          <div className="relative z-10">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-10">
              <div style={{
                width: "40px", height: "40px", borderRadius: "12px",
                background: "linear-gradient(135deg, #7C3AED 0%, #4C1D95 100%)",
                boxShadow: "0 0 20px rgba(124,58,237,0.5)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontWeight: "bold", color: "white", fontSize: "18px",
              }}>S</div>
              <span style={{ fontWeight: 700, fontSize: "20px", color: "white", letterSpacing: "-0.02em" }}>
                StudentOS
              </span>
            </div>

            {/* Headline */}
            <div className="mb-8">
              <h1 style={{
                fontSize: "28px", fontWeight: 800, lineHeight: 1.2,
                letterSpacing: "-0.03em", color: "white", marginBottom: "12px",
              }}>
                Start tracking your{" "}
                <span style={{
                  background: "linear-gradient(135deg, #A78BFA 0%, #06B6D4 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}>
                  progress today.
                </span>
              </h1>
              <p style={{ fontSize: "14px", color: "rgba(148,163,184,0.9)", lineHeight: 1.6 }}>
                Join aspirants who use data — not guesswork — to crack JEE and NEET. Free to start, no credit card needed.
              </p>
            </div>

            {/* Feature list */}
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              {FEATURES.map((f) => (
                <div key={f.text} style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div style={{
                    width: "32px", height: "32px", borderRadius: "8px", flexShrink: 0,
                    background: "rgba(6,182,212,0.12)",
                    border: "1px solid rgba(6,182,212,0.2)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "14px",
                  }}>
                    {f.icon}
                  </div>
                  <span style={{ fontSize: "13px", color: "rgba(148,163,184,0.85)", lineHeight: 1.4 }}>
                    {f.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom stat strip */}
          <div
            className="relative z-10 mt-10 pt-6"
            style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
          >
            <div style={{ display: "flex", gap: "28px" }}>
              {[["Free", "Forever plan"], ["100%", "Data-driven"], ["∞", "Study hours"]].map(([val, lbl]) => (
                <div key={lbl}>
                  <div style={{ fontSize: "18px", fontWeight: 700, color: "white", fontFamily: "monospace" }}>{val}</div>
                  <div style={{ fontSize: "11px", color: "rgba(148,163,184,0.6)", marginTop: "2px" }}>{lbl}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Right: Clerk SignUp ── */}
        <div
          className="lg:w-[54%] flex items-center justify-center p-6 lg:p-10"
          style={{ backgroundColor: "rgba(15,23,42,0.4)" }}
        >
          <div className="w-full max-w-[400px]">
            <SignUp
              routing="path"
              path={`${basePath}/sign-up`}
              signInUrl={`${basePath}/sign-in`}
              appearance={{
                elements: {
                  rootBox: "w-full",
                  cardBox: "w-full !shadow-none !border-0 !bg-transparent !rounded-none",
                  card: "!shadow-none !border-0 !bg-transparent !rounded-none !p-0",
                  footer: "!shadow-none !border-0 !bg-transparent !rounded-none",
                  header: "!pb-5",
                  headerTitle: "!text-white !text-2xl !font-bold !tracking-tight",
                  headerSubtitle: "!text-slate-400 !text-sm",
                  socialButtonsBlockButton: "!border-white/10 !bg-white/5 hover:!bg-white/10 !text-white !transition-colors",
                  socialButtonsBlockButtonText: "!text-white !font-medium",
                  dividerLine: "!bg-white/10",
                  dividerText: "!text-slate-500 !text-xs",
                  formFieldLabel: "!text-slate-300 !text-sm !font-medium",
                  formFieldInput: [
                    "!bg-white/5 !border-white/10 !text-white !rounded-xl !h-11 !text-sm",
                    "focus:!border-violet-500/60 focus:!ring-2 focus:!ring-violet-500/20",
                    "!transition-all !duration-200 placeholder:!text-slate-600",
                  ].join(" "),
                  formButtonPrimary: [
                    "!rounded-xl !h-11 !font-semibold !text-white !text-sm !border-0",
                    "!transition-all !duration-200 hover:!opacity-90",
                    "!shadow-md !shadow-violet-500/20 hover:!shadow-lg hover:!shadow-violet-500/30",
                  ].join(" "),
                  footerActionText: "!text-slate-500 !text-sm",
                  footerActionLink: "!text-violet-400 hover:!text-violet-300 !font-medium !transition-colors",
                  identityPreviewText: "!text-white",
                  identityPreviewEditButton: "!text-violet-400",
                  formFieldSuccessText: "!text-emerald-400 !text-xs",
                  formFieldErrorText: "!text-red-400 !text-xs",
                  alertText: "!text-red-400 !text-sm",
                  alert: "!bg-red-500/10 !border-red-500/20 !rounded-xl",
                  otpCodeFieldInput: "!border-white/15 !bg-white/5 !text-white",
                  logoBox: "!hidden",
                },
                variables: {
                  colorPrimary: "#7C3AED",
                  colorBackground: "transparent",
                  colorInputBackground: "rgba(255,255,255,0.05)",
                  colorInputText: "#fff",
                  colorText: "#E2E8F0",
                  colorTextSecondary: "#94A3B8",
                  colorDanger: "#F87171",
                  fontFamily: "'Inter', sans-serif",
                  borderRadius: "12px",
                },
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

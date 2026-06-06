import { Link, useLocation } from "wouter";
import { LayoutDashboard, BookOpen, PenTool, Target, BarChart2, User, LogOut, Moon, Sun, Menu, X } from "lucide-react";
import { useState } from "react";
import { useClerk } from "@clerk/react";
import { useTheme } from "@/lib/theme-provider";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/study-tracker", label: "Study Tracker", icon: BookOpen },
  { href: "/mock-tracker", label: "Mock Tracker", icon: PenTool },
  { href: "/weak-topics", label: "Weak Topics", icon: Target },
  { href: "/analytics", label: "Analytics", icon: BarChart2 },
  { href: "/profile", label: "Profile", icon: User },
];

function NavLink({ href, label, icon: Icon, active }: { href: string; label: string; icon: React.ElementType; active: boolean }) {
  return (
    <Link
      href={href}
      className="relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group select-none"
      style={active
        ? { color: "#fff", backgroundColor: "rgba(124,58,237,0.12)" }
        : { color: "hsl(var(--muted-foreground))" }
      }
    >
      {active && (
        <span
          className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full"
          style={{ backgroundColor: "#7C3AED", boxShadow: "0 0 10px rgba(124,58,237,0.8)" }}
        />
      )}
      <Icon
        className="w-[18px] h-[18px] flex-shrink-0 transition-colors"
        style={active ? { color: "#A78BFA" } : {}}
      />
      <span>{label}</span>
    </Link>
  );
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { signOut } = useClerk();
  const { theme, setTheme } = useTheme();
  const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

  const sidebarStyle: React.CSSProperties = {
    backgroundColor: "hsl(var(--sidebar))",
    borderColor: "rgba(255,255,255,0.07)",
  };

  const dividerStyle: React.CSSProperties = { borderColor: "rgba(255,255,255,0.07)" };

  return (
    <div className="flex h-screen bg-background overflow-hidden">

      {/* ── Desktop Sidebar ── */}
      <aside className="hidden md:flex w-[240px] flex-col h-full border-r flex-shrink-0" style={sidebarStyle}>

        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-5 border-b" style={dividerStyle}>
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-white text-sm flex-shrink-0"
            style={{
              background: "linear-gradient(135deg, #7C3AED 0%, #4C1D95 100%)",
              boxShadow: "0 0 14px rgba(124,58,237,0.45)",
            }}
          >
            S
          </div>
          <span className="font-bold text-lg tracking-tight">StudentOS</span>
        </div>

        {/* Nav items */}
        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-0.5">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.href} {...item} active={location === item.href} />
          ))}
        </nav>

        {/* Bottom */}
        <div className="px-3 py-3 border-t space-y-0.5" style={dividerStyle}>
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150"
            style={{ color: "hsl(var(--muted-foreground))" }}
            onMouseEnter={(e) => { const el = e.currentTarget; el.style.backgroundColor = "rgba(255,255,255,0.05)"; el.style.color = "hsl(var(--foreground))"; }}
            onMouseLeave={(e) => { const el = e.currentTarget; el.style.backgroundColor = ""; el.style.color = "hsl(var(--muted-foreground))"; }}
          >
            {theme === "dark" ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
            {theme === "dark" ? "Light Mode" : "Dark Mode"}
          </button>
          <button
            onClick={() => signOut({ redirectUrl: basePath || "/" })}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150"
            style={{ color: "rgb(248,113,113)" }}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "rgba(239,68,68,0.08)"; e.currentTarget.style.color = "rgb(252,165,165)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = ""; e.currentTarget.style.color = "rgb(248,113,113)"; }}
          >
            <LogOut className="w-[18px] h-[18px]" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* ── Main Content ── */}
      <main className="flex-1 flex flex-col h-full min-w-0 overflow-hidden relative">

        {/* Ambient background glow */}
        <div
          className="absolute top-0 right-0 w-[700px] h-[700px] pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(124,58,237,0.07) 0%, transparent 70%)",
            transform: "translate(30%, -25%)",
            filter: "blur(50px)",
          }}
        />

        {/* ── Mobile Header ── */}
        <header
          className="md:hidden flex items-center justify-between px-4 py-3 border-b flex-shrink-0 relative z-20"
          style={sidebarStyle}
        >
          <div className="flex items-center gap-2.5">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center font-bold text-white text-xs"
              style={{ background: "linear-gradient(135deg, #7C3AED, #4C1D95)", boxShadow: "0 0 10px rgba(124,58,237,0.4)" }}
            >
              S
            </div>
            <span className="font-bold tracking-tight">StudentOS</span>
          </div>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="text-muted-foreground p-1 rounded-md hover:bg-white/5 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </header>

        {/* ── Mobile Menu ── */}
        {mobileOpen && (
          <div
            className="md:hidden absolute top-[52px] left-0 right-0 bottom-0 z-50 flex flex-col"
            style={sidebarStyle}
          >
            <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-0.5">
              {NAV_ITEMS.map((item) => (
                <div key={item.href} onClick={() => setMobileOpen(false)}>
                  <NavLink {...item} active={location === item.href} />
                </div>
              ))}
            </nav>
            <div className="px-3 py-3 border-t space-y-0.5" style={dividerStyle}>
              <button
                className="flex items-center gap-3 w-full px-3 py-3 rounded-lg text-sm font-medium"
                style={{ color: "hsl(var(--muted-foreground))" }}
                onClick={() => { setTheme(theme === "dark" ? "light" : "dark"); setMobileOpen(false); }}
              >
                {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                {theme === "dark" ? "Light Mode" : "Dark Mode"}
              </button>
              <button
                className="flex items-center gap-3 w-full px-3 py-3 rounded-lg text-sm font-medium"
                style={{ color: "rgb(248,113,113)" }}
                onClick={() => signOut({ redirectUrl: "/" })}
              >
                <LogOut className="w-5 h-5" />
                Sign Out
              </button>
            </div>
          </div>
        )}

        {/* ── Page Content ── */}
        <div className="flex-1 overflow-auto relative z-10">
          {children}
        </div>
      </main>
    </div>
  );
}

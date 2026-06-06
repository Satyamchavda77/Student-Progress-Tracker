import React from "react";
import { 
  LayoutDashboard, 
  BookOpen, 
  ClipboardList, 
  Target, 
  BarChart2, 
  User, 
  LogOut, 
  Flame,
  Clock,
  Award,
  CheckCircle2,
  TrendingUp,
  Zap,
  Crosshair
} from "lucide-react";

export function Dark() {
  return (
    <div 
      className="w-[1280px] h-[860px] flex overflow-hidden font-sans text-white select-none"
      style={{ backgroundColor: "#0F0F13" }}
    >
      {/* Sidebar */}
      <aside 
        className="w-[240px] h-full flex flex-col border-r relative z-10"
        style={{ 
          backgroundColor: "#161620", 
          borderColor: "rgba(255,255,255,0.07)"
        }}
      >
        <div className="p-6 flex items-center gap-3">
          <div 
            className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-lg"
            style={{ 
              background: "linear-gradient(135deg, #7C3AED 0%, #4C1D95 100%)",
              boxShadow: "0 0 15px rgba(124, 58, 237, 0.4)"
            }}
          >
            S
          </div>
          <span className="text-xl font-bold tracking-tight text-white">StudentOS</span>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          <NavItem icon={<LayoutDashboard size={20} />} label="Dashboard" active />
          <NavItem icon={<BookOpen size={20} />} label="Study Tracker" />
          <NavItem icon={<ClipboardList size={20} />} label="Mock Tracker" />
          <NavItem icon={<Target size={20} />} label="Weak Topics" />
          <NavItem icon={<BarChart2 size={20} />} label="Analytics" />
          <NavItem icon={<User size={20} />} label="Profile" />
        </nav>

        <div className="p-4 border-t" style={{ borderColor: "rgba(255,255,255,0.07)" }}>
          <button className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors duration-200">
            <LogOut size={20} />
            <span className="font-medium text-sm">Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 h-full overflow-y-auto p-10 relative">
        {/* Subtle background glow */}
        <div 
          className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none opacity-20"
          style={{
            background: "radial-gradient(circle, #7C3AED 0%, transparent 70%)",
            transform: "translate(20%, -20%)",
            filter: "blur(60px)"
          }}
        />

        {/* Header */}
        <header className="flex justify-between items-end mb-10 relative z-10">
          <div>
            <h1 className="text-3xl font-bold tracking-tight mb-2 text-white">Dashboard</h1>
            <p className="text-gray-400 text-sm tracking-wide">Stay focused. The exam is exactly 142 days away.</p>
          </div>
          <button 
            className="px-4 py-2 text-sm font-medium rounded-md transition-all flex items-center gap-2"
            style={{ 
              backgroundColor: "rgba(124, 58, 237, 0.15)",
              borderColor: "rgba(124, 58, 237, 0.4)",
              borderWidth: "1px",
              color: "#A78BFA",
              boxShadow: "0 0 15px rgba(124, 58, 237, 0.1)"
            }}
          >
            <Crosshair size={16} />
            Set Goal
          </button>
        </header>

        <div className="grid grid-cols-12 gap-6 relative z-10">
          
          {/* Left Column */}
          <div className="col-span-8 space-y-6">
            
            {/* Daily Goal & XP Row */}
            <div className="grid grid-cols-2 gap-6">
              {/* Daily Goal */}
              <Card>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-2 text-gray-300">
                    <Clock size={18} className="text-cyan-400" />
                    <h3 className="font-semibold text-sm tracking-wider uppercase">Daily Goal</h3>
                  </div>
                  <span className="text-xs font-medium text-gray-400">75%</span>
                </div>
                <div className="flex items-end gap-2 mb-3">
                  <span className="text-3xl font-mono font-bold">4.5<span className="text-xl text-gray-500">h</span></span>
                  <span className="text-sm text-gray-500 mb-1">/ 6.0h</span>
                </div>
                <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className="h-full rounded-full relative"
                    style={{ 
                      width: "75%", 
                      backgroundColor: "#06B6D4",
                      boxShadow: "0 0 10px #06B6D4" 
                    }}
                  />
                </div>
              </Card>

              {/* XP Level */}
              <Card>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-2 text-gray-300">
                    <Zap size={18} className="text-violet-400" />
                    <h3 className="font-semibold text-sm tracking-wider uppercase">Experience</h3>
                  </div>
                  <span 
                    className="text-xs font-bold px-2 py-0.5 rounded"
                    style={{ backgroundColor: "rgba(124, 58, 237, 0.2)", color: "#C4B5FD" }}
                  >
                    Lvl 4
                  </span>
                </div>
                <div className="flex items-end gap-2 mb-3">
                  <span className="text-3xl font-mono font-bold">1,240<span className="text-xl text-gray-500">xp</span></span>
                  <span className="text-sm text-gray-500 mb-1">/ 2,000xp</span>
                </div>
                <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className="h-full rounded-full relative"
                    style={{ 
                      width: "62%", 
                      backgroundColor: "#7C3AED",
                      boxShadow: "0 0 10px #7C3AED" 
                    }}
                  />
                </div>
              </Card>
            </div>

            {/* 4 Stat Cards */}
            <div className="grid grid-cols-4 gap-4">
              <StatCard title="Study Hours" value="47" unit="h" icon={<Clock size={16} />} trend="+12%" />
              <StatCard title="Streak" value="12" unit="d" icon={<Flame size={16} className="text-orange-400" />} trend="🔥" valueColor="#FB923C" />
              <StatCard title="Mock Tests" value="8" icon={<ClipboardList size={16} />} trend="+2" />
              <StatCard title="Weak Topics" value="5" icon={<Target size={16} className="text-red-400" />} trend="-1" trendDown />
            </div>

            {/* Mock Test Mini Chart (visual filler to make it realistic) */}
            <Card className="h-[220px] flex flex-col">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-semibold text-sm text-gray-300 tracking-wider uppercase">Mock Test Performance</h3>
                <span className="text-xs text-gray-400 border border-white/10 px-2 py-1 rounded">Last 5 Tests</span>
              </div>
              <div className="flex-1 flex items-end gap-4 justify-between pt-4 pb-2 border-b border-white/5 relative">
                {/* Chart Grid Lines */}
                <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                  <div className="border-t border-white/5 w-full"></div>
                  <div className="border-t border-white/5 w-full"></div>
                  <div className="border-t border-white/5 w-full"></div>
                  <div className="border-t border-white/5 w-full"></div>
                </div>
                
                {/* Bars */}
                <ChartBar height="45%" label="M1" score="320" />
                <ChartBar height="52%" label="M2" score="345" />
                <ChartBar height="48%" label="M3" score="330" />
                <ChartBar height="65%" label="M4" score="410" />
                <ChartBar height="72%" label="M5" score="480" active />
              </div>
            </Card>

          </div>

          {/* Right Column */}
          <div className="col-span-4 space-y-6">
            
            {/* Streak Records */}
            <Card>
              <div className="flex items-center gap-2 mb-6">
                <Flame size={18} className="text-orange-400" />
                <h3 className="font-semibold text-sm text-gray-300 tracking-wider uppercase">Consistency</h3>
              </div>
              
              <div className="space-y-6">
                <div className="relative">
                  <p className="text-sm text-gray-500 mb-1">Current Streak</p>
                  <div className="flex items-baseline gap-2">
                    <span 
                      className="text-4xl font-mono font-bold"
                      style={{ 
                        color: "#FB923C", 
                        textShadow: "0 0 20px rgba(251, 146, 60, 0.4)" 
                      }}
                    >
                      12
                    </span>
                    <span className="text-gray-400 font-medium">days</span>
                  </div>
                </div>
                
                <div className="w-full h-px bg-white/10"></div>
                
                <div>
                  <p className="text-sm text-gray-500 mb-1">Longest Streak</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-mono font-bold text-white">21</span>
                    <span className="text-gray-400 text-sm">days</span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Achievements */}
            <Card>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Award size={18} className="text-violet-400" />
                  <h3 className="font-semibold text-sm text-gray-300 tracking-wider uppercase">Badges</h3>
                </div>
                <span className="text-xs text-violet-400 font-medium">View All</span>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <BadgeItem 
                  icon={<Flame size={24} className="text-orange-400" />} 
                  name="Hot Streak" 
                  desc="7 days straight" 
                  earned 
                  glowColor="rgba(251,146,60,0.3)" 
                />
                <BadgeItem 
                  icon={<Target size={24} className="text-cyan-400" />} 
                  name="Sharpshooter" 
                  desc="100% accuracy" 
                  earned 
                  glowColor="rgba(6,182,212,0.3)" 
                />
                <BadgeItem 
                  icon={<BookOpen size={24} className="text-white" />} 
                  name="Bookworm" 
                  desc="50 hours study" 
                  earned={false} 
                />
                <BadgeItem 
                  icon={<TrendingUp size={24} className="text-white" />} 
                  name="Ascension" 
                  desc="Score 500+" 
                  earned={false} 
                />
              </div>
            </Card>

          </div>
        </div>
      </main>
    </div>
  );
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <div 
      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all duration-200 relative ${
        active ? "text-white" : "text-gray-400 hover:text-gray-200 hover:bg-white/5"
      }`}
      style={active ? { backgroundColor: "rgba(124, 58, 237, 0.1)" } : {}}
    >
      {active && (
        <div 
          className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-[20px] rounded-r-full"
          style={{ 
            backgroundColor: "#7C3AED",
            boxShadow: "0 0 10px #7C3AED"
          }}
        />
      )}
      <div className={active ? "text-violet-400" : ""}>{icon}</div>
      <span className="font-medium text-sm">{label}</span>
    </div>
  );
}

function Card({ children, className = "" }: { children: React.ReactNode, className?: string }) {
  return (
    <div 
      className={`p-6 rounded-xl ${className}`}
      style={{ 
        backgroundColor: "#1C1C28",
        border: "1px solid rgba(255,255,255,0.07)",
        boxShadow: "0 4px 20px rgba(0,0,0,0.2)"
      }}
    >
      {children}
    </div>
  );
}

function StatCard({ title, value, unit, icon, trend, trendDown = false, valueColor = "white" }: any) {
  return (
    <div 
      className="p-4 rounded-xl flex flex-col justify-between"
      style={{ 
        backgroundColor: "#1C1C28",
        border: "1px solid rgba(255,255,255,0.07)"
      }}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="text-gray-400">{icon}</div>
        <span className={`text-xs font-medium ${trendDown ? 'text-red-400' : 'text-emerald-400'}`}>
          {trend}
        </span>
      </div>
      <div>
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-mono font-bold" style={{ color: valueColor }}>{value}</span>
          {unit && <span className="text-sm text-gray-500">{unit}</span>}
        </div>
        <p className="text-xs text-gray-400 mt-1">{title}</p>
      </div>
    </div>
  );
}

function ChartBar({ height, label, score, active = false }: any) {
  return (
    <div className="flex flex-col items-center gap-2 relative z-10 group">
      <div 
        className="w-10 rounded-t-sm transition-all relative overflow-hidden"
        style={{ 
          height, 
          backgroundColor: active ? "rgba(124, 58, 237, 0.8)" : "rgba(255,255,255,0.1)",
          boxShadow: active ? "0 0 15px rgba(124, 58, 237, 0.3)" : "none"
        }}
      >
        {active && (
          <div className="absolute top-0 left-0 right-0 h-1 bg-violet-400"></div>
        )}
      </div>
      <span className={`text-xs ${active ? 'text-white font-medium' : 'text-gray-500'}`}>{label}</span>
      
      {/* Tooltip on hover */}
      <div className="absolute -top-10 opacity-0 group-hover:opacity-100 transition-opacity bg-[#2A2A38] text-white text-xs py-1 px-2 rounded pointer-events-none shadow-xl border border-white/10 whitespace-nowrap">
        Score: {score}
      </div>
    </div>
  );
}

function BadgeItem({ icon, name, desc, earned, glowColor }: any) {
  return (
    <div 
      className="p-3 rounded-lg border flex flex-col items-center text-center gap-2 transition-all"
      style={{ 
        borderColor: earned ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.03)",
        backgroundColor: earned ? "rgba(255,255,255,0.02)" : "transparent",
        opacity: earned ? 1 : 0.3,
        boxShadow: earned ? `inset 0 0 20px ${glowColor}, 0 0 10px ${glowColor}` : "none"
      }}
    >
      <div className="p-2 rounded-full bg-white/5">
        {icon}
      </div>
      <div>
        <h4 className="text-xs font-semibold text-gray-200">{name}</h4>
        <p className="text-[10px] text-gray-500 mt-0.5">{desc}</p>
      </div>
    </div>
  );
}

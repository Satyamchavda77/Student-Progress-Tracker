import React from "react";
import { 
  LayoutDashboard, 
  BookOpen, 
  Target, 
  BrainCircuit, 
  BarChart2, 
  User, 
  Moon,
  LogOut,
  Flame,
  Clock,
  Award,
  Zap,
  CheckCircle2,
  Lock
} from "lucide-react";

export function Minimal() {
  return (
    <div className="flex h-screen w-full font-inter text-gray-900 bg-white" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');
        .font-mono { font-family: 'JetBrains Mono', monospace; }
        .font-inter { font-family: 'Inter', system-ui, sans-serif; }
      `}} />
      
      {/* Sidebar */}
      <aside className="w-[240px] flex-shrink-0 bg-[#F7F8FA] border-r border-[#E5E7EB] flex flex-col justify-between">
        <div>
          <div className="h-16 flex items-center px-6 border-b border-transparent">
            <div className="flex items-center gap-2 text-gray-900 font-medium tracking-tight">
              <div className="w-6 h-6 bg-gray-900 text-white rounded flex items-center justify-center text-xs font-bold">
                S
              </div>
              StudentOS
            </div>
          </div>
          
          <nav className="mt-6 px-3 flex flex-col gap-1">
            <a href="#" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-900 bg-gray-200/50 rounded-sm">
              <LayoutDashboard size={16} className="text-gray-700" />
              Dashboard
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 rounded-sm transition-colors">
              <BookOpen size={16} className="text-gray-500" />
              Study Tracker
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 rounded-sm transition-colors">
              <Target size={16} className="text-gray-500" />
              Mock Tracker
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 rounded-sm transition-colors">
              <BrainCircuit size={16} className="text-gray-500" />
              Weak Topics
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 rounded-sm transition-colors">
              <BarChart2 size={16} className="text-gray-500" />
              Analytics
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 rounded-sm transition-colors">
              <User size={16} className="text-gray-500" />
              Profile
            </a>
          </nav>
        </div>

        <div className="px-3 pb-6 flex flex-col gap-1">
          <button className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 rounded-sm transition-colors text-left">
            <Moon size={16} className="text-gray-500" />
            Dark Mode
          </button>
          <button className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 rounded-sm transition-colors text-left">
            <LogOut size={16} className="text-gray-500" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto bg-white">
        <div className="max-w-5xl mx-auto p-10 flex flex-col gap-8">
          
          {/* Header */}
          <header className="flex items-center justify-between">
            <h1 className="text-2xl font-medium tracking-tight text-gray-900">Dashboard</h1>
            <button className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-md hover:bg-gray-800 transition-colors shadow-xs">
              Set Goal
            </button>
          </header>

          <div className="grid grid-cols-3 gap-6">
            
            {/* Left Column (Main Stats) */}
            <div className="col-span-2 flex flex-col gap-6">
              
              {/* Daily Goal */}
              <div className="border border-[#E5E7EB] p-5 rounded-lg shadow-sm">
                <div className="flex justify-between items-end mb-3">
                  <div>
                    <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Daily Goal</h2>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-mono text-gray-900">4.5h</span>
                      <span className="text-sm font-medium text-gray-500">/ 6h studied today</span>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-gray-500">75%</span>
                </div>
                <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-gray-600 rounded-full" style={{ width: '75%' }}></div>
                </div>
              </div>

              {/* 4 Stat Cards */}
              <div className="grid grid-cols-2 gap-4">
                <div className="border border-[#E5E7EB] p-4 rounded-lg shadow-sm flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Study Hours</span>
                    <Clock size={14} className="text-gray-400" />
                  </div>
                  <div className="text-2xl font-mono text-gray-900">47h</div>
                </div>
                <div className="border border-[#E5E7EB] p-4 rounded-lg shadow-sm flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Current Streak</span>
                    <Flame size={14} className="text-gray-400" />
                  </div>
                  <div className="text-2xl font-mono text-gray-900">12d</div>
                </div>
                <div className="border border-[#E5E7EB] p-4 rounded-lg shadow-sm flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Mock Tests</span>
                    <Target size={14} className="text-gray-400" />
                  </div>
                  <div className="text-2xl font-mono text-gray-900">8</div>
                </div>
                <div className="border border-[#E5E7EB] p-4 rounded-lg shadow-sm flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Weak Topics</span>
                    <BrainCircuit size={14} className="text-gray-400" />
                  </div>
                  <div className="text-2xl font-mono text-gray-900">5</div>
                </div>
              </div>
            </div>

            {/* Right Column (XP & Extra) */}
            <div className="col-span-1 flex flex-col gap-6">
              
              {/* XP Card */}
              <div className="border border-[#E5E7EB] p-5 rounded-lg shadow-sm bg-[#FAFAFA]">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Current Level</span>
                  <Award size={16} className="text-gray-400" />
                </div>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-3xl font-mono text-gray-900">4</span>
                </div>
                <div className="flex justify-between text-xs font-mono text-gray-500 mb-2">
                  <span>1240 XP</span>
                  <span>1500 XP</span>
                </div>
                <div className="h-1 w-full bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-gray-500 rounded-full" style={{ width: '82%' }}></div>
                </div>
              </div>

              {/* Streak Records */}
              <div className="border border-[#E5E7EB] rounded-lg shadow-sm">
                <div className="border-b border-[#E5E7EB] px-4 py-3">
                  <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Streak Records</h3>
                </div>
                <div className="flex divide-x divide-[#E5E7EB]">
                  <div className="p-4 flex-1">
                    <div className="text-xs text-gray-500 mb-1">Current</div>
                    <div className="text-lg font-mono text-gray-900">12 days</div>
                  </div>
                  <div className="p-4 flex-1">
                    <div className="text-xs text-gray-500 mb-1">Longest</div>
                    <div className="text-lg font-mono text-gray-900">21 days</div>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Achievements Grid */}
          <div>
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">Achievements</h3>
            <div className="grid grid-cols-4 gap-4">
              
              {/* Earned */}
              <div className="border border-[#E5E7EB] p-4 rounded-lg flex flex-col items-center text-center gap-2 bg-gray-50/50">
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-700">
                  <Zap size={18} />
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-900">Quick Starter</div>
                  <div className="text-xs text-gray-500">Studied 5 days in a row</div>
                </div>
              </div>

              <div className="border border-[#E5E7EB] p-4 rounded-lg flex flex-col items-center text-center gap-2 bg-gray-50/50">
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-700">
                  <Target size={18} />
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-900">Sharpshooter</div>
                  <div className="text-xs text-gray-500">Scored 80%+ in a mock</div>
                </div>
              </div>

              {/* Locked */}
              <div className="border border-[#E5E7EB] p-4 rounded-lg flex flex-col items-center text-center gap-2 opacity-60 grayscale">
                <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400">
                  <Lock size={18} />
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-500">Night Owl</div>
                  <div className="text-xs text-gray-400">Study past midnight</div>
                </div>
              </div>

              <div className="border border-[#E5E7EB] p-4 rounded-lg flex flex-col items-center text-center gap-2 opacity-60 grayscale">
                <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400">
                  <Lock size={18} />
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-500">Marathon</div>
                  <div className="text-xs text-gray-400">Study 10h in one day</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </main>
    </div>
  );
}

import React from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  Target, 
  AlertTriangle, 
  BarChart2, 
  User, 
  Moon, 
  LogOut,
  Clock,
  Flame,
  CheckCircle2,
  Trophy,
  Medal,
  Star,
  Award
} from 'lucide-react';

export function Vibrant() {
  return (
    <div className="flex h-[860px] w-[1280px] overflow-hidden bg-[#F5F3FF] font-sans antialiased" style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap');
          
          .vibrant-shadow {
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03);
          }
          
          .badge-glow {
            box-shadow: 0 0 20px rgba(250, 204, 21, 0.4);
          }
          
          .progress-gradient {
            background: linear-gradient(90deg, #4F46E5 0%, #8B5CF6 100%);
          }
        `}
      </style>

      {/* Sidebar */}
      <div className="w-[240px] bg-[#4F46E5] text-white flex flex-col justify-between shrink-0">
        <div>
          {/* Logo */}
          <div className="flex items-center gap-3 px-6 py-8">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center font-bold text-[#4F46E5] text-xl shadow-sm">
              S
            </div>
            <span className="font-bold text-xl tracking-tight">StudentOS</span>
          </div>

          {/* Navigation */}
          <nav className="px-4 space-y-1 mt-4">
            <NavItem icon={<LayoutDashboard size={20} />} label="Dashboard" active />
            <NavItem icon={<BookOpen size={20} />} label="Study Tracker" />
            <NavItem icon={<Target size={20} />} label="Mock Tracker" />
            <NavItem icon={<AlertTriangle size={20} />} label="Weak Topics" />
            <NavItem icon={<BarChart2 size={20} />} label="Analytics" />
            <NavItem icon={<User size={20} />} label="Profile" />
          </nav>
        </div>

        {/* Bottom Actions */}
        <div className="px-4 py-6 space-y-1">
          <NavItem icon={<Moon size={20} />} label="Dark Mode" />
          <NavItem icon={<LogOut size={20} />} label="Sign Out" />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-10">
        {/* Header */}
        <header className="flex justify-between items-end mb-10">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Dashboard</h1>
            <p className="text-gray-500 mt-1 font-medium text-sm">Welcome back! You're on track for your daily goal.</p>
          </div>
          <button className="bg-[#4F46E5] hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-semibold shadow-md transition-colors flex items-center gap-2 text-sm">
            <Target size={16} />
            Set Goal
          </button>
        </header>

        <div className="grid grid-cols-12 gap-6">
          
          {/* Main Column */}
          <div className="col-span-8 space-y-6">
            
            {/* Daily Goal Progress */}
            <div className="bg-white rounded-xl p-6 vibrant-shadow relative overflow-hidden">
              <div className="flex justify-between items-end mb-4">
                <div>
                  <h2 className="text-lg font-bold text-gray-900">Daily Study Goal</h2>
                  <p className="text-sm font-semibold text-indigo-600 mt-1">Keep it up! Just 1.5h to go. 💪</p>
                </div>
                <div className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm font-bold">
                  75%
                </div>
              </div>
              <div className="w-full bg-gray-100 h-[10px] rounded-full overflow-hidden">
                <div className="bg-[#4F46E5] h-full rounded-full" style={{ width: '75%' }}></div>
              </div>
              <div className="flex justify-between text-xs font-semibold text-gray-400 mt-2">
                <span>0h</span>
                <span className="text-indigo-600">4.5h</span>
                <span>6h</span>
              </div>
            </div>

            {/* Stat Cards Grid */}
            <div className="grid grid-cols-2 gap-6">
              <StatCard 
                icon={<Clock size={24} className="text-blue-500" />}
                iconBg="bg-blue-100"
                value="47h"
                label="Study Hours"
              />
              <StatCard 
                icon={<Flame size={24} className="text-orange-500" />}
                iconBg="bg-orange-100"
                value="12d"
                label="Current Streak"
              />
              <StatCard 
                icon={<CheckCircle2 size={24} className="text-emerald-500" />}
                iconBg="bg-emerald-100"
                value="8"
                label="Mock Tests"
              />
              <StatCard 
                icon={<AlertTriangle size={24} className="text-rose-500" />}
                iconBg="bg-rose-100"
                value="5"
                label="Weak Topics"
              />
            </div>

            {/* Streak Records */}
            <div className="bg-orange-50 rounded-xl p-6 vibrant-shadow border border-orange-100">
              <div className="flex items-center gap-2 mb-4">
                <Flame className="text-orange-500" size={20} />
                <h2 className="text-lg font-bold text-orange-900">Streak Records</h2>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-4 shadow-sm border border-orange-100 flex flex-col items-center justify-center">
                  <span className="text-sm font-semibold text-orange-600/70 mb-1 uppercase tracking-wider">Current</span>
                  <div className="text-3xl font-extrabold text-orange-600 flex items-center gap-1">
                    12 <span className="text-lg text-orange-400 font-bold">days</span>
                  </div>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm border border-orange-100 flex flex-col items-center justify-center">
                  <span className="text-sm font-semibold text-orange-600/70 mb-1 uppercase tracking-wider">Longest</span>
                  <div className="text-3xl font-extrabold text-orange-500 flex items-center gap-1">
                    21 <span className="text-lg text-orange-300 font-bold">days</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column */}
          <div className="col-span-4 space-y-6">
            
            {/* XP / Level Card */}
            <div className="bg-white rounded-xl p-6 vibrant-shadow text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 progress-gradient"></div>
              
              <div className="w-20 h-20 mx-auto bg-indigo-50 rounded-full flex items-center justify-center mb-3 shadow-inner">
                <Trophy size={36} className="text-indigo-600" />
              </div>
              
              <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest">Level 4</h3>
              <p className="text-2xl font-extrabold text-gray-900 mt-1 mb-4">Scholar</p>
              
              <div className="text-left">
                <div className="flex justify-between text-sm font-bold mb-2">
                  <span className="text-indigo-600">1240 XP</span>
                  <span className="text-gray-400">1500 XP</span>
                </div>
                <div className="w-full bg-gray-100 h-[8px] rounded-full overflow-hidden mb-1">
                  <div className="h-full rounded-full progress-gradient shadow-[0_0_10px_rgba(79,70,229,0.4)]" style={{ width: '82%' }}></div>
                </div>
                <p className="text-xs text-center font-semibold text-gray-400 mt-2">260 XP to Level 5</p>
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-white rounded-xl p-6 vibrant-shadow">
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Medal size={20} className="text-indigo-600" />
                Achievements
              </h2>
              
              <div className="grid grid-cols-2 gap-4">
                <BadgeItem 
                  icon={<Star size={24} className="text-yellow-600 fill-yellow-400" />}
                  label="First Blood"
                  earned={true}
                />
                <BadgeItem 
                  icon={<Flame size={24} className="text-orange-500 fill-orange-400" />}
                  label="7 Day Streak"
                  earned={true}
                />
                <BadgeItem 
                  icon={<Award size={24} className="text-gray-400" />}
                  label="Mock Master"
                  earned={false}
                />
                <BadgeItem 
                  icon={<Target size={24} className="text-gray-400" />}
                  label="Perfect Score"
                  earned={false}
                />
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <div className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all ${
      active 
        ? 'bg-white text-[#4F46E5] shadow-sm font-bold' 
        : 'text-indigo-100 hover:bg-white/10 font-medium hover:text-white'
    }`}>
      {icon}
      <span className="text-sm">{label}</span>
    </div>
  );
}

function StatCard({ icon, iconBg, value, label }: { icon: React.ReactNode, iconBg: string, value: string, label: string }) {
  return (
    <div className="bg-white rounded-xl p-5 vibrant-shadow flex items-center gap-4">
      <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${iconBg}`}>
        {icon}
      </div>
      <div>
        <div className="text-3xl font-extrabold text-gray-900 leading-none">{value}</div>
        <div className="text-sm font-semibold text-gray-500 mt-1">{label}</div>
      </div>
    </div>
  );
}

function BadgeItem({ icon, label, earned }: { icon: React.ReactNode, label: string, earned: boolean }) {
  return (
    <div className={`flex flex-col items-center p-3 rounded-lg border ${
      earned 
        ? 'bg-yellow-50 border-yellow-200 badge-glow' 
        : 'bg-gray-50 border-gray-100 opacity-60 grayscale'
    }`}>
      <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
        earned ? 'bg-yellow-200 shadow-sm' : 'bg-gray-200'
      }`}>
        {icon}
      </div>
      <span className={`text-xs font-bold text-center ${earned ? 'text-yellow-800' : 'text-gray-500'}`}>
        {label}
      </span>
    </div>
  );
}

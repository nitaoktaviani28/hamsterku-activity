import { useState } from 'react'
import {
  LayoutDashboard, CalendarDays, CalendarRange, Calendar, Target, Activity,
  Wallet, Briefcase, Users, GraduationCap, Heart, Sun, Moon, Menu, X,
  Download, Upload, ChevronRight, Sparkles, TrendingUp
} from 'lucide-react'
import { HamsterIcon } from './Hamster'

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'daily', label: 'Harian', icon: CalendarDays },
  { id: 'weekly', label: 'Mingguan', icon: CalendarRange },
  { id: 'monthly', label: 'Bulanan', icon: Calendar },
  { id: 'goals', label: 'Target Tahunan', icon: Target },
  { id: 'habits', label: 'Kebiasaan', icon: Activity },
  { id: 'financial', label: 'Keuangan', icon: Wallet },
  { id: 'career', label: 'Karir', icon: Briefcase },
  { id: 'community', label: 'Komunitas', icon: Users },
  { id: 'opportunities', label: 'Peluang', icon: TrendingUp },
  { id: 'academic', label: 'Akademik', icon: GraduationCap },
  { id: 'selfcare', label: 'Self-Care', icon: Heart },
]

export default function Layout({ page, setPage, dark, setDark, onExport, onImport, user, onLogout, children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex h-screen overflow-hidden">
      {sidebarOpen && <div className="fixed inset-0 bg-black/30 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      <aside className={`fixed lg:static inset-y-0 left-0 z-40 w-64 flex flex-col transition-transform duration-200 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
        style={{ background: 'var(--bg-secondary)', borderRight: '1px solid var(--border)' }}>

        <div className="p-5 flex items-center gap-2.5">
          <HamsterIcon size={32} />
          <div>
            <div className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>Hammy's Journey</div>
            <div className="text-[10px]" style={{ color: 'var(--text-tertiary)' }}>Life & Career OS 2027</div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-2 overflow-y-auto">
          {navItems.map(item => (
            <button key={item.id}
              onClick={() => { setPage(item.id); setSidebarOpen(false) }}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium mb-0.5 transition-colors"
              style={{
                background: page === item.id ? 'var(--bg-tertiary)' : 'transparent',
                color: page === item.id ? 'var(--accent)' : 'var(--text-secondary)',
              }}>
              <item.icon size={17} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-3 border-t" style={{ borderColor: 'var(--border)' }}>
          {user && (
            <div className="flex items-center gap-2 mb-3 px-1">
              <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                style={{ background: 'var(--accent)', color: 'white' }}>
                {user.name?.[0]?.toUpperCase() || '?'}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-medium truncate" style={{ color: 'var(--text-primary)' }}>{user.name}</div>
                <div className="text-[10px] truncate" style={{ color: 'var(--text-tertiary)' }}>{user.email}</div>
              </div>
            </div>
          )}
          <div className="flex gap-2 mb-2">
            <button onClick={onExport} className="btn-secondary flex-1 flex items-center justify-center gap-1.5 text-xs py-1.5">
              <Download size={13} /> Ekspor
            </button>
            <label className="btn-secondary flex-1 flex items-center justify-center gap-1.5 text-xs py-1.5 cursor-pointer">
              <Upload size={13} /> Impor
              <input type="file" accept=".json" className="hidden" onChange={e => e.target.files[0] && onImport(e.target.files[0])} />
            </label>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setDark(!dark)}
              className="btn-secondary flex-1 flex items-center justify-center gap-1.5 text-xs py-1.5">
              {dark ? <Sun size={13} /> : <Moon size={13} />}
              {dark ? 'Terang' : 'Gelap'}
            </button>
            {onLogout && (
              <button onClick={onLogout}
                className="btn-secondary flex items-center justify-center gap-1.5 text-xs py-1.5 px-3"
                style={{ color: '#ef4444' }}>
                Keluar
              </button>
            )}
          </div>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto">
        <div className="lg:hidden sticky top-0 z-20 flex items-center gap-3 px-4 py-3"
          style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border)' }}>
          <button onClick={() => setSidebarOpen(true)}>
            <Menu size={20} style={{ color: 'var(--text-primary)' }} />
          </button>
          <HamsterIcon size={24} />
          <span className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>Hammy's Journey</span>
        </div>
        <div className="p-4 md:p-6 lg:p-8 max-w-6xl mx-auto fade-in">
          {children}
        </div>
      </main>
    </div>
  )
}

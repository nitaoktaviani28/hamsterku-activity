import { Plus, Calendar, Target, TrendingUp, Clock, CheckCircle2, Circle, Sparkles, Users, Briefcase, GraduationCap, Heart } from 'lucide-react'
import ProgressRing from '../components/ProgressRing'
import { HamsterHappy, HamsterSleep, HamsterCelebrate, HamsterStudy } from '../components/Hamster'
import { format, startOfYear, endOfYear, differenceInDays, isToday, isBefore, parseISO } from 'date-fns'
import { id as idLocale } from 'date-fns/locale'

const quotes = [
  "Konsistensi kecil setiap hari menghasilkan perubahan besar.",
  "Kamu tidak perlu sempurna, cukup konsisten.",
  "Hari ini adalah investasi untuk masa depan.",
  "Progres lebih penting daripada kesempurnaan.",
  "Setiap langkah kecil membawamu lebih dekat ke tujuan.",
  "Disiplin adalah jembatan antara tujuan dan pencapaian.",
  "Masa depanmu dibentuk oleh apa yang kamu lakukan hari ini.",
  "Jangan menunggu motivasi, bangun kebiasaan.",
  "Satu persen lebih baik setiap hari.",
  "Kamu lebih kuat dari yang kamu kira.",
]

function getGreeting() {
  const h = new Date().getHours()
  if (h < 11) return 'Selamat Pagi'
  if (h < 15) return 'Selamat Siang'
  if (h < 18) return 'Selamat Sore'
  return 'Selamat Malam'
}

function getYearProgress() {
  const now = new Date()
  const start = startOfYear(now)
  const end = endOfYear(now)
  const total = differenceInDays(end, start)
  const elapsed = differenceInDays(now, start)
  return Math.round((elapsed / total) * 100)
}

export default function Dashboard({ data, setPage, onQuickAdd, userName }) {
  const today = new Date()
  const todayStr = format(today, 'yyyy-MM-dd')
  const quoteOfDay = quotes[today.getDate() % quotes.length]
  const yearProgress = getYearProgress()

  const todayTasks = data.tasks.filter(t => t.dueDate === todayStr)
  const completedToday = todayTasks.filter(t => t.completed).length
  const todayPercent = todayTasks.length ? Math.round((completedToday / todayTasks.length) * 100) : 0

  const upcomingDeadlines = data.tasks
    .filter(t => !t.completed && t.dueDate && !isBefore(parseISO(t.dueDate), today))
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 5)

  const activeGoals = data.goals.filter(g => g.status !== 'Selesai')
  const totalGoalProgress = data.goals.length
    ? Math.round(data.goals.reduce((s, g) => s + g.progress, 0) / data.goals.length)
    : 0

  const todayHabits = data.habits.filter(h => h.type === 'daily')
  const completedHabits = todayHabits.filter(h => data.habitLog[`${h.id}_${todayStr}`]).length
  const habitPercent = todayHabits.length ? Math.round((completedHabits / todayHabits.length) * 100) : 0

  const areas = [
    { name: 'Personal Growth', icon: Heart, color: '#F97316', desc: 'Kebiasaan & self-care' },
    { name: 'Pengembangan Karir', icon: Briefcase, color: '#EA580C', desc: 'Sertifikasi & skill' },
    { name: 'AWS Student Builder', icon: Users, color: '#FB923C', desc: 'Komunitas BINUS' },
    { name: 'CloudKraf', icon: Sparkles, color: '#FBBF24', desc: 'Konten & komunitas' },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="card flex flex-col md:flex-row md:items-center justify-between gap-4" style={{ background: 'linear-gradient(135deg, var(--accent-soft), var(--bg-secondary))' }}>
        <div className="flex items-center gap-4">
          <div className="hidden md:block">
            {new Date().getHours() < 6 || new Date().getHours() >= 22 ? <HamsterSleep size={72} /> : todayPercent === 100 ? <HamsterCelebrate size={72} /> : <HamsterHappy size={72} />}
          </div>
          <div>
            <p className="text-sm mb-1" style={{ color: 'var(--text-tertiary)' }}>
              {format(today, 'EEEE, d MMMM yyyy', { locale: idLocale })}
            </p>
            <h1 className="text-2xl md:text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>
              {getGreeting()}{userName ? `, ${userName.split(' ')[0]}` : ''}
            </h1>
            <p className="text-sm mt-2 italic" style={{ color: 'var(--text-tertiary)' }}>"{quoteOfDay}"</p>
          </div>
        </div>
        <button onClick={onQuickAdd} className="btn-primary flex items-center gap-2 self-start">
          <Plus size={16} /> Tambah Tugas
        </button>
      </div>

      {/* Year Progress */}
      <div className="card">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>Progres 2027</span>
          <span className="text-sm font-semibold" style={{ color: 'var(--accent)' }}>{yearProgress}%</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${yearProgress}%`, background: 'var(--accent)' }} />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card flex items-center gap-3 cursor-pointer" onClick={() => setPage('daily')}>
          <ProgressRing percent={todayPercent} size={52} stroke={5} />
          <div>
            <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Tugas Hari Ini</div>
            <div className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>{completedToday}/{todayTasks.length}</div>
          </div>
        </div>
        <div className="card flex items-center gap-3 cursor-pointer" onClick={() => setPage('habits')}>
          <ProgressRing percent={habitPercent} size={52} stroke={5} color="var(--success)" />
          <div>
            <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Kebiasaan</div>
            <div className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>{completedHabits}/{todayHabits.length}</div>
          </div>
        </div>
        <div className="card flex items-center gap-3 cursor-pointer" onClick={() => setPage('goals')}>
          <ProgressRing percent={totalGoalProgress} size={52} stroke={5} color="var(--info)" />
          <div>
            <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Target</div>
            <div className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>{totalGoalProgress}%</div>
          </div>
        </div>
        <div className="card flex items-center gap-3 cursor-pointer" onClick={() => setPage('career')}>
          <ProgressRing percent={Math.round((data.certifications.filter(c => c.status === 'Selesai').length / data.certifications.length) * 100)} size={52} stroke={5} color="var(--warning)" />
          <div>
            <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Sertifikasi</div>
            <div className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>{data.certifications.filter(c => c.status === 'Selesai').length}/{data.certifications.length}</div>
          </div>
        </div>
      </div>

      {/* Four Areas */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {areas.map(a => (
          <div key={a.name} className="card cursor-pointer text-center" onClick={() =>
            a.name === 'Personal Growth' ? setPage('habits') :
            a.name === 'Pengembangan Karir' ? setPage('career') :
            setPage('community')
          }>
            <div className="w-10 h-10 rounded-xl mx-auto mb-3 flex items-center justify-center" style={{ background: a.color + '20' }}>
              <a.icon size={20} style={{ color: a.color }} />
            </div>
            <div className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{a.name}</div>
            <div className="text-xs mt-1" style={{ color: 'var(--text-tertiary)' }}>{a.desc}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        {/* Today's Tasks */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>Tugas Hari Ini</h3>
            <button onClick={() => setPage('daily')} className="btn-ghost">Lihat semua</button>
          </div>
          {todayTasks.length === 0 ? (
            <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>Belum ada tugas hari ini</p>
          ) : (
            <div className="space-y-2">
              {todayTasks.slice(0, 5).map(t => (
                <div key={t.id} className="flex items-center gap-3">
                  {t.completed ? <CheckCircle2 size={16} style={{ color: 'var(--success)' }} /> : <Circle size={16} style={{ color: 'var(--text-tertiary)' }} />}
                  <span className={`text-sm ${t.completed ? 'line-through' : ''}`} style={{ color: t.completed ? 'var(--text-tertiary)' : 'var(--text-primary)' }}>{t.title}</span>
                  {t.priority === 'Tinggi' && <span className="text-[10px] px-1.5 py-0.5 rounded" style={{ background: '#ef444420', color: '#ef4444' }}>!</span>}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Upcoming Deadlines */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>Deadline Mendatang</h3>
          </div>
          {upcomingDeadlines.length === 0 ? (
            <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>Tidak ada deadline mendatang</p>
          ) : (
            <div className="space-y-2">
              {upcomingDeadlines.map(t => (
                <div key={t.id} className="flex items-center justify-between">
                  <span className="text-sm" style={{ color: 'var(--text-primary)' }}>{t.title}</span>
                  <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>{format(parseISO(t.dueDate), 'd MMM', { locale: idLocale })}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Active Goals */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>Target Aktif</h3>
          <button onClick={() => setPage('goals')} className="btn-ghost">Lihat semua</button>
        </div>
        <div className="grid md:grid-cols-2 gap-3">
          {activeGoals.slice(0, 4).map(g => (
            <div key={g.id} className="flex items-center gap-3 p-3 rounded-lg" style={{ background: 'var(--bg-tertiary)' }}>
              <ProgressRing percent={g.progress} size={40} stroke={4} />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate" style={{ color: 'var(--text-primary)' }}>{g.title}</div>
                <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>{g.progress}% selesai</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

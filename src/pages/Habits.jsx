import { useState } from 'react'
import { ChevronLeft, ChevronRight, Flame, Footprints, BookOpen, Languages, BookMarked, Clock, Moon, Apple, Droplets, Dumbbell, Star, CircleHelp } from 'lucide-react'
import { format, subDays, addMonths, subMonths, startOfMonth, endOfMonth, eachDayOfInterval, getDay, isSameDay } from 'date-fns'
import { id as idLocale } from 'date-fns/locale'
import { HamsterWalk, HamsterRead, HamsterEnglish, HamsterPray, HamsterEat, HamsterShower, HamsterExercise, HamsterCelebrate, HamsterWithMessage } from '../components/Hamster'

const iconMap = { Footprints, BookOpen, Languages, BookMarked, Clock, Moon, Apple, Droplets, Dumbbell, Star }

const hamsterMap = {
  h1: { Hamster: HamsterWalk, msg: 'Yuk jalan pagi!' },
  h2: { Hamster: HamsterRead, msg: 'Waktunya baca buku!' },
  h3: { Hamster: HamsterEnglish, msg: 'Let\'s learn English!' },
  h4: { Hamster: HamsterRead, msg: 'Waktunya baca Quran' },
  h5: { Hamster: HamsterPray, msg: 'Jangan lupa sholat!' },
  h6: { Hamster: HamsterPray, msg: 'Bangun tahajud yuk!' },
  h7: { Hamster: HamsterEat, msg: 'Makan yang sehat ya!' },
  h8: { Hamster: HamsterShower, msg: 'Waktunya mandi sore!' },
  h9: { Hamster: HamsterExercise, msg: 'Gym time! Semangat!' },
  h10: { Hamster: HamsterExercise, msg: 'Ayo olahraga!' },
  h11: { Hamster: HamsterPray, msg: 'Puasa sunnah yuk!' },
}

function HabitIcon({ name, size = 16, ...props }) {
  const Icon = iconMap[name] || CircleHelp
  return <Icon size={size} {...props} />
}

export default function Habits({ data, toggleHabit }) {
  const [month, setMonth] = useState(new Date())
  const today = new Date()
  const todayStr = format(today, 'yyyy-MM-dd')

  const dailyHabits = data.habits.filter(h => h.type === 'daily')
  const weeklyHabits = data.habits.filter(h => h.type === 'weekly')

  const completedToday = dailyHabits.filter(h => data.habitLog[`${h.id}_${todayStr}`]).length
  const todayPercent = dailyHabits.length ? Math.round((completedToday / dailyHabits.length) * 100) : 0

  function getStreak(habitId) {
    let streak = 0
    let d = today
    while (true) {
      const ds = format(d, 'yyyy-MM-dd')
      if (data.habitLog[`${habitId}_${ds}`]) { streak++; d = subDays(d, 1) }
      else break
    }
    return streak
  }

  const monthStart = startOfMonth(month)
  const monthEnd = endOfMonth(month)
  const monthDays = eachDayOfInterval({ start: monthStart, end: monthEnd })
  const startPad = (getDay(monthStart) + 6) % 7

  const [selectedHabit, setSelectedHabit] = useState(dailyHabits[0]?.id)

  return (
    <div className="space-y-6">
      {/* Hamster encouragement */}
      <div className="card flex items-center gap-4" style={{ background: 'linear-gradient(135deg, var(--accent-soft), var(--bg-secondary))' }}>
        <HamsterWithMessage
          hamster={todayPercent === 100 ? HamsterCelebrate : dailyHabits.find(h => !data.habitLog[`${h.id}_${todayStr}`]) ? (hamsterMap[dailyHabits.find(h => !data.habitLog[`${h.id}_${todayStr}`])?.id]?.Hamster || HamsterWalk) : HamsterCelebrate}
          message={todayPercent === 100 ? 'Semua selesai! Hebat!' : hamsterMap[dailyHabits.find(h => !data.habitLog[`${h.id}_${todayStr}`])?.id]?.msg || 'Ayo semangat!'}
          size={56}
        />
        <div className="flex-1">
          <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>Kebiasaan Harian</h2>
          <div className="flex items-center gap-3 mt-1">
            <div className="text-2xl font-bold" style={{ color: 'var(--accent)' }}>{todayPercent}%</div>
            <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>{completedToday}/{dailyHabits.length} selesai hari ini</div>
          </div>
        </div>
      </div>

      <div className="progress-bar" style={{ height: 8 }}>
        <div className="progress-fill" style={{ width: `${todayPercent}%`, background: 'var(--accent)' }} />
      </div>

      <div className="space-y-2">
        {dailyHabits.map(h => {
          const checked = data.habitLog[`${h.id}_${todayStr}`]
          const streak = getStreak(h.id)
          return (
            <div key={h.id} className="card flex items-center gap-3 cursor-pointer" onClick={() => toggleHabit(h.id, todayStr)}>
              <div className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{ background: checked ? 'var(--success)' : 'var(--accent-soft)', border: 'none' }}>
                {checked
                  ? <span className="text-white text-xs font-bold">✓</span>
                  : <HabitIcon name={h.icon} size={15} style={{ color: 'var(--accent)' }} />
                }
              </div>
              <div className="flex-1">
                <span className="text-sm font-medium" style={{ color: checked ? 'var(--text-tertiary)' : 'var(--text-primary)', textDecoration: checked ? 'line-through' : 'none' }}>
                  {h.name}
                </span>
              </div>
              {streak > 0 && (
                <div className="flex items-center gap-1 px-2 py-0.5 rounded-full" style={{ background: 'var(--accent-soft)' }}>
                  <Flame size={12} style={{ color: 'var(--accent)' }} />
                  <span className="text-xs font-semibold" style={{ color: 'var(--accent)' }}>{streak}</span>
                </div>
              )}
            </div>
          )
        })}
      </div>

      <h3 className="text-sm font-semibold mt-6" style={{ color: 'var(--text-primary)' }}>Kebiasaan Mingguan</h3>
      <div className="space-y-2">
        {weeklyHabits.map(h => {
          const checked = data.habitLog[`${h.id}_${todayStr}`]
          return (
            <div key={h.id} className="card flex items-center gap-3 cursor-pointer" onClick={() => toggleHabit(h.id, todayStr)}>
              <div className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{ background: checked ? 'var(--success)' : 'var(--accent-soft)' }}>
                {checked
                  ? <span className="text-white text-xs font-bold">✓</span>
                  : <HabitIcon name={h.icon} size={15} style={{ color: 'var(--accent)' }} />
                }
              </div>
              <span className="text-sm font-medium" style={{ color: checked ? 'var(--text-tertiary)' : 'var(--text-primary)' }}>
                {h.name}
              </span>
            </div>
          )
        })}
      </div>

      {/* Monthly Heatmap */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Heatmap Bulanan</h3>
          <select value={selectedHabit} onChange={e => setSelectedHabit(e.target.value)}
            className="text-xs py-1 px-2" style={{ width: 'auto' }}>
            {dailyHabits.map(h => <option key={h.id} value={h.id}>{h.name}</option>)}
          </select>
        </div>
        <div className="flex items-center justify-between mb-3">
          <button onClick={() => setMonth(subMonths(month, 1))}><ChevronLeft size={16} style={{ color: 'var(--text-tertiary)' }} /></button>
          <span className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>{format(month, 'MMMM yyyy', { locale: idLocale })}</span>
          <button onClick={() => setMonth(addMonths(month, 1))}><ChevronRight size={16} style={{ color: 'var(--text-tertiary)' }} /></button>
        </div>
        <div className="grid grid-cols-7 gap-1">
          {['S', 'S', 'R', 'K', 'J', 'S', 'M'].map((d, i) => (
            <div key={i} className="text-center text-[10px] py-1" style={{ color: 'var(--text-tertiary)' }}>{d}</div>
          ))}
          {Array.from({ length: startPad }).map((_, i) => <div key={'p' + i} />)}
          {monthDays.map(day => {
            const ds = format(day, 'yyyy-MM-dd')
            const done = selectedHabit && data.habitLog[`${selectedHabit}_${ds}`]
            return (
              <button key={ds} onClick={() => selectedHabit && toggleHabit(selectedHabit, ds)}
                className="aspect-square rounded-lg flex items-center justify-center text-[10px] transition-colors"
                style={{
                  background: done ? 'var(--accent)' : isSameDay(day, today) ? 'var(--bg-tertiary)' : 'transparent',
                  color: done ? 'white' : 'var(--text-secondary)',
                  border: isSameDay(day, today) && !done ? '1px solid var(--accent)' : '1px solid transparent',
                }}>
                {day.getDate()}
              </button>
            )
          })}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3">
        {dailyHabits.slice(0, 4).map(h => {
          const streak = getStreak(h.id)
          const monthDone = monthDays.filter(d => data.habitLog[`${h.id}_${format(d, 'yyyy-MM-dd')}`]).length
          const monthPct = Math.round((monthDone / monthDays.length) * 100)
          return (
            <div key={h.id} className="card">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: 'var(--accent-soft)' }}>
                  <HabitIcon name={h.icon} size={14} style={{ color: 'var(--accent)' }} />
                </div>
                <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{h.name}</span>
              </div>
              <div className="flex items-center gap-1">
                <Flame size={12} style={{ color: 'var(--accent)' }} />
                <span className="text-xs font-semibold" style={{ color: 'var(--accent)' }}>{streak} hari</span>
              </div>
              <div className="text-[10px] mt-0.5" style={{ color: 'var(--text-tertiary)' }}>{monthPct}% bulan ini</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

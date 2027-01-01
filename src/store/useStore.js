import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'my2027_data'

const defaultHabits = [
  { id: 'h1', name: 'Jalan kaki 30 menit pagi', type: 'daily', icon: 'Footprints' },
  { id: 'h2', name: 'Baca buku 15 menit', type: 'daily', icon: 'BookOpen' },
  { id: 'h3', name: 'Belajar bahasa Inggris 10 menit', type: 'daily', icon: 'Languages' },
  { id: 'h4', name: 'Baca Al-Quran 2 halaman', type: 'daily', icon: 'BookMarked' },
  { id: 'h5', name: 'Sholat tepat waktu', type: 'daily', icon: 'Clock' },
  { id: 'h6', name: 'Tahajud', type: 'daily', icon: 'Moon' },
  { id: 'h7', name: 'Makan sehat', type: 'daily', icon: 'Apple' },
  { id: 'h8', name: 'Mandi jam 5 sore', type: 'daily', icon: 'Droplets' },
  { id: 'h9', name: 'Gym Sabtu (2 jam)', type: 'weekly', icon: 'Dumbbell', day: 6 },
  { id: 'h10', name: 'Gym Minggu (2 jam)', type: 'weekly', icon: 'Dumbbell', day: 0 },
  { id: 'h11', name: 'Puasa sunnah (Senin/Kamis)', type: 'weekly', icon: 'Star' },
]

const defaultCerts = [
  { id: 'c1', name: 'AZ-305', provider: 'Azure', status: 'Belum Mulai', progress: 0, examDate: '', notes: '', practiceProgress: 0, completionDate: '' },
  { id: 'c2', name: 'AZ-700', provider: 'Azure', status: 'Belum Mulai', progress: 0, examDate: '', notes: '', practiceProgress: 0, completionDate: '' },
  { id: 'c3', name: 'AWS DevOps Professional', provider: 'AWS', status: 'Belum Mulai', progress: 0, examDate: '', notes: '', practiceProgress: 0, completionDate: '' },
  { id: 'c4', name: 'AWS Solutions Architect Associate', provider: 'AWS', status: 'Belum Mulai', progress: 0, examDate: '', notes: '', practiceProgress: 0, completionDate: '' },
  { id: 'c5', name: 'AWS CloudOps Associate', provider: 'AWS', status: 'Belum Mulai', progress: 0, examDate: '', notes: '', practiceProgress: 0, completionDate: '' },
  { id: 'c6', name: 'AWS AI Practitioner', provider: 'AWS', status: 'Belum Mulai', progress: 0, examDate: '', notes: '', practiceProgress: 0, completionDate: '' },
  { id: 'c7', name: 'AWS Developer Associate', provider: 'AWS', status: 'Belum Mulai', progress: 0, examDate: '', notes: '', practiceProgress: 0, completionDate: '' },
  { id: 'c8', name: 'AWS Solutions Architect Professional', provider: 'AWS', status: 'Belum Mulai', progress: 0, examDate: '', notes: '', practiceProgress: 0, completionDate: '' },
  { id: 'c9', name: 'Google Cloud Associate', provider: 'GCP', status: 'Belum Mulai', progress: 0, examDate: '', notes: '', practiceProgress: 0, completionDate: '' },
  { id: 'c10', name: 'CKA', provider: 'CNCF', status: 'Belum Mulai', progress: 0, examDate: '', notes: '', practiceProgress: 0, completionDate: '' },
  { id: 'c11', name: 'CKAD', provider: 'CNCF', status: 'Belum Mulai', progress: 0, examDate: '', notes: '', practiceProgress: 0, completionDate: '' },
]

const defaultFinancial = {
  targets: {
    stockInvestment: 500000,
    emergencySavings: 1000000,
    laptopSavings: 15000000,
  },
  totalLaptopSaved: 0,
  laptopGoalReached: false,
  transactions: [],
}

const defaultGoals = [
  { id: 'g1', title: 'Belajar Docker dari dasar hingga mahir', category: 'Karir', targetDate: '2027-06-30', priority: 'Tinggi', progress: 0, status: 'Belum Mulai', milestones: [] },
  { id: 'g2', title: 'Review networking dari fundamental', category: 'Karir', targetDate: '2027-03-31', priority: 'Tinggi', progress: 0, status: 'Belum Mulai', milestones: [] },
  { id: 'g3', title: 'Kuasai layanan Azure', category: 'Karir', targetDate: '2027-12-31', priority: 'Tinggi', progress: 0, status: 'Belum Mulai', milestones: [] },
  { id: 'g4', title: 'Kuasai layanan AWS', category: 'Karir', targetDate: '2027-12-31', priority: 'Tinggi', progress: 0, status: 'Belum Mulai', milestones: [] },
  { id: 'g5', title: 'Target IPK 3.9-4.0', category: 'Akademik', targetDate: '2027-12-31', priority: 'Tinggi', progress: 0, status: 'Dalam Proses', milestones: [] },
]

const defaultCommunity = {
  awsStudentBuilder: {
    name: 'AWS Student Builder Group BINUS',
    tasks: [
      { id: 'ct1', title: 'Tulis 2 artikel', done: false, deadline: '2027-06-30' },
      { id: 'ct2', title: 'Persiapan ujian AWS Cloud Practitioner', done: false, deadline: '2027-03-31' },
      { id: 'ct3', title: 'Jual merchandise komunitas', done: false, deadline: '2027-06-30' },
      { id: 'ct4', title: 'Event offline 23 Januari dengan AWS UG Bandung', done: false, deadline: '2027-01-23' },
      { id: 'ct5', title: 'Team building 31 Januari', done: false, deadline: '2027-01-31' },
      { id: 'ct6', title: 'Tingkatkan followers Instagram', done: false, deadline: '2027-12-31' },
    ],
  },
  awsCommunityBuilder: {
    name: 'AWS Community Builder',
    tasks: [
      { id: 'ct7', title: 'Tulis 6 artikel selama 2027', done: false, deadline: '2027-12-31' },
      { id: 'ct8', title: 'Kontribusi ke komunitas', done: false, deadline: '2027-12-31' },
      { id: 'ct9', title: 'Track aktivitas speaking & sharing', done: false, deadline: '2027-12-31' },
    ],
  },
  cloudKraf: {
    name: 'CloudKraf',
    tasks: [
      { id: 'ct10', title: 'Bangun website resmi', done: false, deadline: '2027-03-31' },
      { id: 'ct11', title: 'Konten meme & edukasi Instagram', done: false, deadline: '2027-12-31' },
      { id: 'ct12', title: 'Tingkatkan followers Instagram', done: false, deadline: '2027-12-31' },
      { id: 'ct13', title: 'Buat channel YouTube', done: false, deadline: '2027-06-30' },
      { id: 'ct14', title: 'Sesi belajar gratis', done: false, deadline: '2027-12-31' },
    ],
  },
}

const defaultCareerOpportunities = [
  { id: 'co1', title: 'Speaker AWS Community Day Jakarta', status: 'Belum Mulai', notes: '' },
  { id: 'co2', title: 'Speaker AWS Community Day Bandung', status: 'Belum Mulai', notes: '' },
  { id: 'co3', title: 'Freelance lewat Dibimbing', status: 'Belum Mulai', notes: '' },
  { id: 'co4', title: 'Peluang freelance tambahan', status: 'Belum Mulai', notes: '' },
  { id: 'co5', title: 'Asisten dosen online BINUS', status: 'Belum Mulai', notes: '' },
]

const defaultSelfCare = [
  { id: 'sc1', title: 'Scaling gigi', frequency: 'Setiap 3 bulan', history: [] },
  { id: 'sc2', title: 'Salon / facial treatment', frequency: 'Minimal 1x sebulan', history: [] },
]

const defaultData = {
  tasks: [],
  weeklyPlans: {},
  monthlyGoals: {},
  goals: defaultGoals,
  habits: defaultHabits,
  habitLog: {},
  certifications: defaultCerts,
  financial: defaultFinancial,
  community: defaultCommunity,
  careerOpportunities: defaultCareerOpportunities,
  selfCare: defaultSelfCare,
  weeklyReviews: {},
  monthlyReviews: {},
  academic: { targetGpa: 4.0, semesters: [] },
}

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      return { ...defaultData, ...parsed }
    }
  } catch {}
  return { ...defaultData }
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export function useStore() {
  const [data, setData] = useState(loadData)

  useEffect(() => {
    saveData(data)
  }, [data])

  const update = useCallback((fn) => {
    setData(prev => {
      const next = typeof fn === 'function' ? fn(prev) : { ...prev, ...fn }
      return next
    })
  }, [])

  const addTask = useCallback((task) => {
    update(prev => ({ ...prev, tasks: [...prev.tasks, { ...task, id: 't' + Date.now(), createdAt: new Date().toISOString() }] }))
  }, [update])

  const updateTask = useCallback((id, changes) => {
    update(prev => ({ ...prev, tasks: prev.tasks.map(t => t.id === id ? { ...t, ...changes } : t) }))
  }, [update])

  const deleteTask = useCallback((id) => {
    update(prev => ({ ...prev, tasks: prev.tasks.filter(t => t.id !== id) }))
  }, [update])

  const toggleHabit = useCallback((habitId, dateStr) => {
    update(prev => {
      const log = { ...prev.habitLog }
      const key = `${habitId}_${dateStr}`
      log[key] = !log[key]
      return { ...prev, habitLog: log }
    })
  }, [update])

  const exportData = useCallback(() => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `my2027-backup-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
  }, [data])

  const importData = useCallback((file) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const imported = JSON.parse(e.target.result)
        setData({ ...defaultData, ...imported })
      } catch { alert('File tidak valid') }
    }
    reader.readAsText(file)
  }, [])

  return { data, update, addTask, updateTask, deleteTask, toggleHabit, exportData, importData }
}

export function uid() { return Math.random().toString(36).slice(2, 10) }

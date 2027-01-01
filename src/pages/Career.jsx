import { useState } from 'react'
import { Award, Edit3, BookOpen, ChevronDown, ChevronUp } from 'lucide-react'
import Modal from '../components/Modal'
import ProgressRing from '../components/ProgressRing'

const learningGoals = [
  'Belajar Docker dari fundamental hingga advanced',
  'Review networking dari fundamental',
  'Kuasai layanan Azure',
  'Kuasai layanan AWS',
  'Pelajari cloud architecture, DevOps, security, dan automation',
]

const providerColors = { AWS: '#F97316', Azure: '#EA580C', GCP: '#FB923C', CNCF: '#C2410C' }

export default function Career({ data, update }) {
  const [editCert, setEditCert] = useState(null)
  const [expanded, setExpanded] = useState(null)

  const certs = data.certifications
  const completed = certs.filter(c => c.status === 'Selesai').length
  const inProgress = certs.filter(c => c.status === 'Dalam Proses').length

  function saveCert(cert) {
    update(prev => ({
      ...prev,
      certifications: prev.certifications.map(c => c.id === cert.id ? cert : c)
    }))
  }

  const grouped = {}
  certs.forEach(c => { (grouped[c.provider] = grouped[c.provider] || []).push(c) })

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Pengembangan Karir</h2>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="card text-center">
          <div className="text-2xl font-bold" style={{ color: 'var(--success)' }}>{completed}</div>
          <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Selesai</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold" style={{ color: 'var(--info)' }}>{inProgress}</div>
          <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Dalam Proses</div>
        </div>
        <div className="card text-center">
          <div className="text-2xl font-bold" style={{ color: 'var(--text-tertiary)' }}>{certs.length - completed - inProgress}</div>
          <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Belum Mulai</div>
        </div>
      </div>

      {/* Learning Goals */}
      <div className="card">
        <div className="flex items-center gap-2 mb-3">
          <BookOpen size={16} style={{ color: 'var(--info)' }} />
          <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Target Belajar</h3>
        </div>
        <div className="space-y-2">
          {learningGoals.map((g, i) => (
            <div key={i} className="flex items-center gap-2 text-sm">
              <span style={{ color: 'var(--info)' }}>•</span>
              <span style={{ color: 'var(--text-primary)' }}>{g}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Certifications by Provider */}
      {Object.entries(grouped).map(([provider, provCerts]) => (
        <div key={provider}>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-3 h-3 rounded-full" style={{ background: providerColors[provider] || 'var(--accent)' }} />
            <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{provider}</h3>
          </div>
          <div className="space-y-2">
            {provCerts.map(cert => {
              const statusColor = cert.status === 'Selesai' ? 'var(--success)' : cert.status === 'Dalam Proses' ? 'var(--info)' : 'var(--text-tertiary)'
              return (
                <div key={cert.id} className="card">
                  <div className="flex items-center gap-3">
                    <ProgressRing percent={cert.progress} size={44} stroke={4} color={statusColor} />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{cert.name}</h4>
                        <div className="flex gap-1">
                          <button onClick={() => setEditCert(cert)} style={{ color: 'var(--text-tertiary)' }}><Edit3 size={14} /></button>
                          <button onClick={() => setExpanded(expanded === cert.id ? null : cert.id)} style={{ color: 'var(--text-tertiary)' }}>
                            {expanded === cert.id ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                          </button>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: statusColor + '20', color: statusColor }}>{cert.status}</span>
                        <span className="text-[10px]" style={{ color: 'var(--text-tertiary)' }}>{cert.progress}%</span>
                        {cert.examDate && <span className="text-[10px]" style={{ color: 'var(--text-tertiary)' }}>Ujian: {cert.examDate}</span>}
                      </div>
                    </div>
                  </div>
                  {expanded === cert.id && (
                    <div className="mt-3 pt-3 space-y-2" style={{ borderTop: '1px solid var(--border)' }}>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <div className="text-[10px]" style={{ color: 'var(--text-tertiary)' }}>Progres Belajar</div>
                          <div className="progress-bar mt-1"><div className="progress-fill" style={{ width: `${cert.progress}%`, background: statusColor }} /></div>
                        </div>
                        <div>
                          <div className="text-[10px]" style={{ color: 'var(--text-tertiary)' }}>Latihan Soal</div>
                          <div className="progress-bar mt-1"><div className="progress-fill" style={{ width: `${cert.practiceProgress}%`, background: 'var(--warning)' }} /></div>
                        </div>
                      </div>
                      {cert.notes && <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{cert.notes}</p>}
                      {cert.completionDate && <p className="text-[10px]" style={{ color: 'var(--success)' }}>Selesai: {cert.completionDate}</p>}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      ))}

      {editCert && <CertForm cert={editCert} onSave={c => { saveCert(c); setEditCert(null) }} onClose={() => setEditCert(null)} />}
    </div>
  )
}

function CertForm({ cert, onSave, onClose }) {
  const [form, setForm] = useState({ ...cert })
  return (
    <Modal title={`Edit: ${cert.name}`} onClose={onClose}>
      <div className="space-y-3">
        <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
          {['Belum Mulai', 'Dalam Proses', 'Selesai'].map(s => <option key={s}>{s}</option>)}
        </select>
        <div>
          <label className="text-xs mb-1 block" style={{ color: 'var(--text-secondary)' }}>Progres Belajar: {form.progress}%</label>
          <input type="range" min={0} max={100} value={form.progress} onChange={e => setForm({ ...form, progress: Number(e.target.value) })} style={{ accentColor: 'var(--accent)' }} />
        </div>
        <div>
          <label className="text-xs mb-1 block" style={{ color: 'var(--text-secondary)' }}>Progres Latihan Soal: {form.practiceProgress}%</label>
          <input type="range" min={0} max={100} value={form.practiceProgress} onChange={e => setForm({ ...form, practiceProgress: Number(e.target.value) })} style={{ accentColor: 'var(--warning)' }} />
        </div>
        <input type="date" placeholder="Tanggal Ujian" value={form.examDate} onChange={e => setForm({ ...form, examDate: e.target.value })} />
        <input type="date" placeholder="Tanggal Selesai" value={form.completionDate} onChange={e => setForm({ ...form, completionDate: e.target.value })} />
        <textarea placeholder="Catatan belajar" rows={3} value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
        <button className="btn-primary w-full" onClick={() => onSave(form)}>Simpan</button>
      </div>
    </Modal>
  )
}

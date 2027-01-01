import { useState } from 'react'
import { Plus, Edit3, Trash2 } from 'lucide-react'
import { HamsterStudy } from '../components/Hamster'
import Modal from '../components/Modal'
import { uid } from '../store/useStore'

export default function Academic({ data, update }) {
  const [showAdd, setShowAdd] = useState(false)
  const [editSem, setEditSem] = useState(null)
  const academic = data.academic

  function addSemester(sem) {
    update(prev => ({ ...prev, academic: { ...prev.academic, semesters: [...prev.academic.semesters, { ...sem, id: 's' + uid() }] } }))
  }

  function updateSemester(sem) {
    update(prev => ({ ...prev, academic: { ...prev.academic, semesters: prev.academic.semesters.map(s => s.id === sem.id ? sem : s) } }))
  }

  function deleteSemester(id) {
    update(prev => ({ ...prev, academic: { ...prev.academic, semesters: prev.academic.semesters.filter(s => s.id !== id) } }))
  }

  const avgGpa = academic.semesters.length
    ? (academic.semesters.reduce((s, sem) => s + (sem.gpa || 0), 0) / academic.semesters.length).toFixed(2)
    : '-'

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Akademik</h2>
        <button onClick={() => setShowAdd(true)} className="btn-primary flex items-center gap-1.5"><Plus size={15} /> Tambah Semester</button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="card text-center">
          <div className="text-sm" style={{ color: 'var(--text-tertiary)' }}>Target IPK</div>
          <div className="text-2xl font-bold" style={{ color: 'var(--accent)' }}>{academic.targetGpa}</div>
        </div>
        <div className="card text-center">
          <div className="text-sm" style={{ color: 'var(--text-tertiary)' }}>IPK Rata-rata</div>
          <div className="text-2xl font-bold" style={{ color: 'var(--success)' }}>{avgGpa}</div>
        </div>
      </div>

      {academic.semesters.length === 0 ? (
        <div className="text-center py-12">
          <div className="mx-auto w-fit mb-3"><HamsterStudy size={80} /></div>
          <p className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>Belum ada data semester</p>
          <p className="text-xs mt-1" style={{ color: 'var(--text-tertiary)' }}>Tambah semester untuk tracking IPK-mu!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {academic.semesters.map(sem => (
            <div key={sem.id} className="card">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{sem.name}</h4>
                <div className="flex gap-1">
                  <button onClick={() => setEditSem(sem)} style={{ color: 'var(--text-tertiary)' }}><Edit3 size={14} /></button>
                  <button onClick={() => deleteSemester(sem.id)} style={{ color: '#ef4444' }}><Trash2 size={14} /></button>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div>
                  <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>IPK</div>
                  <div className="text-lg font-bold" style={{ color: sem.gpa >= 3.9 ? 'var(--success)' : 'var(--warning)' }}>{sem.gpa || '-'}</div>
                </div>
                {sem.notes && <p className="text-xs flex-1" style={{ color: 'var(--text-tertiary)' }}>{sem.notes}</p>}
              </div>
            </div>
          ))}
        </div>
      )}

      {(showAdd || editSem) && (
        <SemesterForm
          initial={editSem}
          onSave={sem => { editSem ? updateSemester(sem) : addSemester(sem); setShowAdd(false); setEditSem(null) }}
          onClose={() => { setShowAdd(false); setEditSem(null) }}
        />
      )}
    </div>
  )
}

function SemesterForm({ initial, onSave, onClose }) {
  const [form, setForm] = useState(initial || { name: '', gpa: '', notes: '' })
  return (
    <Modal title={initial ? 'Edit Semester' : 'Tambah Semester'} onClose={onClose}>
      <div className="space-y-3">
        <input placeholder="Nama semester (contoh: Semester 5)" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <input type="number" step="0.01" min="0" max="4" placeholder="IPK" value={form.gpa} onChange={e => setForm({ ...form, gpa: Number(e.target.value) })} />
        <textarea placeholder="Catatan" rows={2} value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
        <button className="btn-primary w-full" onClick={() => { if (form.name) onSave(form) }}>Simpan</button>
      </div>
    </Modal>
  )
}

import { useState } from 'react'
import { Plus, Trash2, TrendingUp, PiggyBank, Laptop, Home } from 'lucide-react'
import { HamsterMoney } from '../components/Hamster'
import Modal from '../components/Modal'
import ProgressRing from '../components/ProgressRing'
import { uid } from '../store/useStore'
import { format } from 'date-fns'
import { id as idLocale } from 'date-fns/locale'

const fmt = (n) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n)

export default function Financial({ data, update }) {
  const [showAdd, setShowAdd] = useState(false)
  const fin = data.financial

  const totalEmergency = fin.transactions.filter(t => t.type === 'emergency').reduce((s, t) => s + t.amount, 0)
  const totalInvestment = fin.transactions.filter(t => t.type === 'investment').reduce((s, t) => s + t.amount, 0)
  const totalLaptop = fin.transactions.filter(t => t.type === 'laptop').reduce((s, t) => s + t.amount, 0)
  const totalRenovation = fin.transactions.filter(t => t.type === 'renovation').reduce((s, t) => s + t.amount, 0)
  const laptopReached = totalLaptop >= fin.targets.laptopSavings

  const laptopPercent = Math.min(100, Math.round((totalLaptop / fin.targets.laptopSavings) * 100))

  function addTransaction(tx) {
    update(prev => ({
      ...prev,
      financial: { ...prev.financial, transactions: [...prev.financial.transactions, { ...tx, id: 'tx' + uid(), date: tx.date || format(new Date(), 'yyyy-MM-dd') }] }
    }))
  }

  function deleteTransaction(id) {
    update(prev => ({
      ...prev,
      financial: { ...prev.financial, transactions: prev.financial.transactions.filter(t => t.id !== id) }
    }))
  }

  return (
    <div className="space-y-6">
      <div className="card flex items-center gap-4" style={{ background: 'linear-gradient(135deg, var(--accent-soft), var(--bg-secondary))' }}>
        <HamsterMoney size={56} />
        <div className="flex-1">
          <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>Keuangan</h2>
          <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Ayo nabung yang rajin!</p>
        </div>
        <button onClick={() => setShowAdd(true)} className="btn-primary flex items-center gap-1.5"><Plus size={15} /> Tambah</button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: '#F9731620' }}><TrendingUp size={16} style={{ color: '#F97316' }} /></div>
            <span className="text-xs font-medium" style={{ color: 'var(--text-tertiary)' }}>Investasi Saham</span>
          </div>
          <div className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>{fmt(totalInvestment)}</div>
          <div className="text-[10px]" style={{ color: 'var(--text-tertiary)' }}>Target: {fmt(fin.targets.stockInvestment)}/bulan</div>
        </div>

        <div className="card">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: '#22c55e20' }}><PiggyBank size={16} style={{ color: '#22c55e' }} /></div>
            <span className="text-xs font-medium" style={{ color: 'var(--text-tertiary)' }}>Dana Darurat</span>
          </div>
          <div className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>{fmt(totalEmergency)}</div>
          <div className="text-[10px]" style={{ color: 'var(--text-tertiary)' }}>Target: {fmt(fin.targets.emergencySavings)}/bulan</div>
        </div>

        <div className="card">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: '#EA580C20' }}><Laptop size={16} style={{ color: '#EA580C' }} /></div>
            <span className="text-xs font-medium" style={{ color: 'var(--text-tertiary)' }}>Tabungan Laptop</span>
          </div>
          <div className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>{fmt(totalLaptop)}</div>
          <div className="text-[10px]" style={{ color: 'var(--text-tertiary)' }}>Target: {fmt(fin.targets.laptopSavings)}</div>
        </div>

        {laptopReached && (
          <div className="card">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: '#f59e0b20' }}><Home size={16} style={{ color: '#f59e0b' }} /></div>
              <span className="text-xs font-medium" style={{ color: 'var(--text-tertiary)' }}>Renovasi Rumah</span>
            </div>
            <div className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>{fmt(totalRenovation)}</div>
          </div>
        )}
      </div>

      {/* Laptop Progress */}
      <div className="card">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
            {laptopReached ? 'Target Laptop Tercapai' : 'Progres Tabungan Laptop'}
          </h3>
          <span className="text-sm font-bold" style={{ color: 'var(--accent)' }}>{laptopPercent}%</span>
        </div>
        <div className="progress-bar" style={{ height: 10 }}>
          <div className="progress-fill" style={{ width: `${laptopPercent}%`, background: laptopReached ? 'var(--success)' : 'var(--accent)' }} />
        </div>
        <div className="flex justify-between mt-2">
          <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>{fmt(totalLaptop)}</span>
          <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>{fmt(fin.targets.laptopSavings)}</span>
        </div>
      </div>

      {/* Ringkasan */}
      <div className="card">
        <h3 className="text-sm font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Ringkasan Keuangan</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Total Tabungan</div>
            <div className="text-lg font-bold" style={{ color: 'var(--success)' }}>{fmt(totalEmergency + totalLaptop + totalRenovation)}</div>
          </div>
          <div>
            <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Total Investasi</div>
            <div className="text-lg font-bold" style={{ color: 'var(--info)' }}>{fmt(totalInvestment)}</div>
          </div>
        </div>
      </div>

      {/* Transaction History */}
      <div className="card">
        <h3 className="text-sm font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Riwayat Transaksi</h3>
        {fin.transactions.length === 0 ? (
          <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>Belum ada transaksi</p>
        ) : (
          <div className="space-y-2 max-h-80 overflow-y-auto">
            {[...fin.transactions].reverse().map(tx => (
              <div key={tx.id} className="flex items-center justify-between p-2 rounded-lg" style={{ background: 'var(--bg-tertiary)' }}>
                <div>
                  <div className="text-sm" style={{ color: 'var(--text-primary)' }}>{tx.description || tx.type}</div>
                  <div className="text-[10px]" style={{ color: 'var(--text-tertiary)' }}>
                    {tx.date} • {tx.type === 'investment' ? 'Investasi' : tx.type === 'emergency' ? 'Dana Darurat' : tx.type === 'laptop' ? 'Laptop' : 'Renovasi'}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold" style={{ color: 'var(--success)' }}>{fmt(tx.amount)}</span>
                  <button onClick={() => deleteTransaction(tx.id)} style={{ color: 'var(--text-tertiary)' }}><Trash2 size={13} /></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showAdd && <TransactionForm onSave={tx => { addTransaction(tx); setShowAdd(false) }} onClose={() => setShowAdd(false)} laptopReached={laptopReached} />}
    </div>
  )
}

function TransactionForm({ onSave, onClose, laptopReached }) {
  const [form, setForm] = useState({ type: 'investment', amount: '', description: '', date: format(new Date(), 'yyyy-MM-dd') })
  const types = [
    { value: 'investment', label: 'Investasi Saham' },
    { value: 'emergency', label: 'Dana Darurat' },
    { value: 'laptop', label: 'Tabungan Laptop' },
    ...(laptopReached ? [{ value: 'renovation', label: 'Renovasi Rumah' }] : []),
  ]
  return (
    <Modal title="Tambah Transaksi" onClose={onClose}>
      <div className="space-y-3">
        <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
          {types.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
        </select>
        <input type="number" placeholder="Jumlah (Rp)" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} />
        <input placeholder="Keterangan" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
        <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
        <button className="btn-primary w-full" onClick={() => { if (form.amount) onSave({ ...form, amount: Number(form.amount) }) }}>Simpan</button>
      </div>
    </Modal>
  )
}

import { useState } from 'react'
import { HamsterHappy, HamsterCelebrate, HamsterIcon } from '../components/Hamster'
import { Eye, EyeOff } from 'lucide-react'

export default function Login({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (isRegister) {
      if (!name || !email || !password) { setError('Semua field harus diisi'); return }
      if (password.length < 4) { setError('Password minimal 4 karakter'); return }
      const users = JSON.parse(localStorage.getItem('hamsterku_users') || '[]')
      if (users.find(u => u.email === email)) { setError('Email sudah terdaftar'); return }
      users.push({ name, email, password })
      localStorage.setItem('hamsterku_users', JSON.stringify(users))
      localStorage.setItem('hamsterku_session', JSON.stringify({ name, email }))
      onLogin({ name, email })
    } else {
      if (!email || !password) { setError('Email dan password harus diisi'); return }
      const users = JSON.parse(localStorage.getItem('hamsterku_users') || '[]')
      const user = users.find(u => u.email === email && u.password === password)
      if (!user) { setError('Email atau password salah'); return }
      localStorage.setItem('hamsterku_session', JSON.stringify({ name: user.name, email: user.email }))
      onLogin({ name: user.name, email: user.email })
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ background: 'var(--bg-primary)' }}>
      <div className="w-full max-w-sm">
        {/* Hamster mascot */}
        <div className="text-center mb-6 fade-in">
          <div className="mx-auto w-fit mb-4">
            {isRegister ? <HamsterCelebrate size={96} /> : <HamsterHappy size={96} />}
          </div>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>Hammy's Journey</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text-tertiary)' }}>
            {isRegister ? 'Buat akun baru yuk!' : 'Selamat datang kembali!'}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="card space-y-4 fade-in">
          {isRegister && (
            <div>
              <label className="text-xs font-medium mb-1.5 block" style={{ color: 'var(--text-secondary)' }}>Nama</label>
              <input placeholder="Nama lengkap" value={name} onChange={e => setName(e.target.value)} autoFocus={isRegister} />
            </div>
          )}

          <div>
            <label className="text-xs font-medium mb-1.5 block" style={{ color: 'var(--text-secondary)' }}>Email</label>
            <input type="email" placeholder="email@contoh.com" value={email} onChange={e => setEmail(e.target.value)} autoFocus={!isRegister} />
          </div>

          <div>
            <label className="text-xs font-medium mb-1.5 block" style={{ color: 'var(--text-secondary)' }}>Password</label>
            <div className="relative">
              <input type={showPass ? 'text' : 'password'} placeholder="Masukkan password" value={password} onChange={e => setPassword(e.target.value)} />
              <button type="button" onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2"
                style={{ color: 'var(--text-tertiary)' }}>
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {error && (
            <div className="text-xs py-2 px-3 rounded-lg" style={{ background: '#ef444415', color: '#ef4444' }}>
              {error}
            </div>
          )}

          <button type="submit" className="btn-primary w-full">
            {isRegister ? 'Daftar' : 'Masuk'}
          </button>

          <div className="text-center">
            <button type="button" onClick={() => { setIsRegister(!isRegister); setError('') }}
              className="text-xs font-medium" style={{ color: 'var(--accent)' }}>
              {isRegister ? 'Sudah punya akun? Masuk' : 'Belum punya akun? Daftar'}
            </button>
          </div>
        </form>

        <p className="text-center text-[10px] mt-6" style={{ color: 'var(--text-tertiary)' }}>
          Data tersimpan di browser kamu
        </p>
      </div>
    </div>
  )
}

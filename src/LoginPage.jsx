import { useState } from 'react';
import { api, setToken } from './api';
import './admin.css';

export default function LoginPage({ onLogin }) {
  const [form, setForm] = useState({ username: '', password: '' });
  const [peran, setPeran] = useState(''); // tampilan saja, belum dikirim ke backend
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setError('');
    setInfo('');
    setLoading(true);
    try {
      const { accessToken } = await api('/auth/login', { method: 'POST', body: form });
      setToken(accessToken);
      onLogin();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function portalOrtu(e) {
    e.preventDefault();
    setError('');
    setInfo('Portal Orang Tua belum tersedia.');
  }

  return (
    <div className="admin-page">
      <header className="admin-nav">
        <span className="admin-brand">TK Kasih Bunda</span>
        <nav>
          <span className="admin-nav-link active">Login Guru/Admin</span>
          <a className="admin-nav-link" href="#" onClick={portalOrtu}>Portal Orang Tua</a>
        </nav>
      </header>

      <main className="admin-main admin-wide admin-center">
        <h1>Login Guru &amp; Admin</h1>
        <p className="admin-lead">
          Masukkan username dan password yang diberikan oleh sekolah untuk
          mengelola data siswa, presensi, dan laporan perkembangan anak.
        </p>

        <section className="admin-card" style={{ textAlign: 'left' }}>
          <h2>Form Login</h2>
          {error && <div className="admin-alert" role="alert">{error}</div>}
          {info && <div className="admin-info" role="status">{info}</div>}
          <form onSubmit={submit}>
            <div className="admin-field">
              <label htmlFor="username">Username</label>
              <input id="username" placeholder="Contoh: guru01" autoComplete="username" required
                value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} />
            </div>
            <div className="admin-field">
              <label htmlFor="password">Password</label>
              <input id="password" type="password" placeholder="Masukkan password" autoComplete="current-password" required
                value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
            </div>
            <div className="admin-field">
              <label htmlFor="peran">Masuk sebagai</label>
              <select id="peran" value={peran} onChange={(e) => setPeran(e.target.value)}>
                <option value="">-- Pilih Peran --</option>
                <option value="guru">Guru</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <button type="submit" className="btn-hijau btn-blok" disabled={loading}>
              {loading ? 'Memproses...' : 'Masuk'}
            </button>
          </form>
        </section>

        <section className="admin-card" style={{ textAlign: 'left' }}>
          <h2>Lupa Password?</h2>
          <p>Hubungi Admin sekolah untuk mengatur ulang password akun Anda.</p>
          <p style={{ margin: 0 }}>
            Orang tua siswa? <a href="#" onClick={portalOrtu}>Masuk ke Portal Orang Tua</a>.
          </p>
        </section>
      </main>

      <footer className="admin-footer">
        &copy; 2026 Aplikasi Manajemen Guru &amp; Admin Sekolah TK Kasih Bunda - Rosa Ardila
      </footer>
    </div>
  );
}

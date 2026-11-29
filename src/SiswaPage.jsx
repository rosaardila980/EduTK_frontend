import { useEffect, useState } from 'react';
import { api } from './api';
import './admin.css';

const kosong = {
  nisn: '', nama: '', tanggalLahir: '', jenisKelamin: 'L',
  kelompok: 'A', namaOrangTua: '', alamat: '',
};

export default function SiswaPage({ onLogout, onBack }) {
  const [list, setList] = useState([]);
  const [stat, setStat] = useState(null);
  const [filter, setFilter] = useState('');
  const [form, setForm] = useState(kosong);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState('');

  async function load(kelompok = filter) {
    try {
      const q = kelompok ? `?kelompok=${kelompok}` : '';
      setList(await api(`/siswa${q}`));
      setStat(await api('/siswa/statistik'));
    } catch (e) {
      setError(e.message);
    }
  }
  useEffect(() => { load(); }, []); // eslint-disable-line

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setError('');
    try {
      const body = { ...form };
      if (!body.alamat) delete body.alamat;
      if (editId) await api(`/siswa/${editId}`, { method: 'PATCH', body });
      else await api('/siswa', { method: 'POST', body });
      setForm(kosong); setEditId(null); load();
    } catch (err) { setError(err.message); }
  }

  function edit(s) {
    setEditId(s.id);
    setForm({
      nisn: s.nisn, nama: s.nama, tanggalLahir: s.tanggalLahir.slice(0, 10),
      jenisKelamin: s.jenisKelamin, kelompok: s.kelompok,
      namaOrangTua: s.namaOrangTua, alamat: s.alamat ?? '',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function hapus(id) {
    if (!confirm('Hapus data siswa ini?')) return;
    try { await api(`/siswa/${id}`, { method: 'DELETE' }); load(); }
    catch (err) { setError(err.message); }
  }

  const jumlah = (k) => stat?.perKelompok.find((x) => x.kelompok === k)?.jumlah ?? 0;

  return (
    <div className="admin-page">
      <header className="admin-nav">
        <button type="button" className="admin-brand" onClick={onBack}>TK Kasih Bunda</button>
        <nav>
          <span className="admin-nav-link active">Data Siswa</span>
          <button type="button" className="admin-nav-link" onClick={onLogout}>Keluar</button>
        </nav>
      </header>

      <main className="admin-main">
        <h1>Data Siswa</h1>
        <p className="admin-lead">Kelola data siswa TK Kasih Bunda.</p>

        {error && <div className="admin-alert" role="alert">{error}</div>}

        <div className="admin-stats">
          <div className="admin-stat"><div className="angka">{stat?.total ?? '-'}</div><div className="label">Total siswa</div></div>
          <div className="admin-stat"><div className="angka">{stat ? jumlah('A') : '-'}</div><div className="label">Kelompok A</div></div>
          <div className="admin-stat"><div className="angka">{stat ? jumlah('B') : '-'}</div><div className="label">Kelompok B</div></div>
        </div>

        <section className="admin-card">
          <h2>{editId ? 'Ubah Data Siswa' : 'Tambah Siswa'}</h2>
          <form onSubmit={submit}>
            <div className="admin-grid">
              <div><label>NISN</label><input placeholder="10 digit" value={form.nisn} onChange={set('nisn')} /></div>
              <div><label>Nama</label><input placeholder="Nama lengkap" value={form.nama} onChange={set('nama')} /></div>
              <div><label>Tanggal lahir</label><input type="date" value={form.tanggalLahir} onChange={set('tanggalLahir')} /></div>
              <div><label>Jenis kelamin</label>
                <select value={form.jenisKelamin} onChange={set('jenisKelamin')}>
                  <option value="L">Laki-laki</option><option value="P">Perempuan</option>
                </select></div>
              <div><label>Kelompok</label>
                <select value={form.kelompok} onChange={set('kelompok')}>
                  <option value="A">Kelompok A</option><option value="B">Kelompok B</option>
                </select></div>
              <div><label>Nama orang tua</label><input value={form.namaOrangTua} onChange={set('namaOrangTua')} /></div>
              <div style={{ gridColumn: '1 / -1' }}><label>Alamat (opsional)</label><input value={form.alamat} onChange={set('alamat')} /></div>
            </div>
            <div style={{ marginTop: '1rem', display: 'flex', gap: '.5rem' }}>
              <button className="btn-hijau">{editId ? 'Simpan perubahan' : 'Tambah siswa'}</button>
              {editId && <button type="button" className="btn-outline-hijau" onClick={() => { setEditId(null); setForm(kosong); }}>Batal</button>}
            </div>
          </form>
        </section>

        <section className="admin-card">
          <div className="admin-toolbar">
            <h2 style={{ margin: 0 }}>Daftar Siswa</h2>
            <select value={filter} onChange={(e) => { setFilter(e.target.value); load(e.target.value); }}>
              <option value="">Semua kelompok</option>
              <option value="A">Kelompok A</option>
              <option value="B">Kelompok B</option>
            </select>
          </div>
          <div className="admin-tablewrap">
            <table className="admin-table">
              <thead><tr><th>NISN</th><th>Nama</th><th>Kelompok</th><th>Orang tua</th><th></th></tr></thead>
              <tbody>
                {list.map((s) => (
                  <tr key={s.id}>
                    <td>{s.nisn}</td>
                    <td>{s.nama}</td>
                    <td><span className={`badge-kel ${s.kelompok}`}>Kelompok {s.kelompok}</span></td>
                    <td>{s.namaOrangTua}</td>
                    <td className="aksi">
                      <button className="btn-outline-hijau btn-kecil" onClick={() => edit(s)}>Ubah</button>{' '}
                      <button className="btn-outline-bahaya btn-kecil" onClick={() => hapus(s.id)}>Hapus</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {list.length === 0 && <div className="admin-kosong">Belum ada data siswa.</div>}
          </div>
        </section>
      </main>
    </div>
  );
}

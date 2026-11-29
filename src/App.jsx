import { useState } from 'react';
import { getToken, clearToken } from './api';
import LoginPage from './LoginPage';
import SiswaPage from './SiswaPage';

export default function App() {
  const [masuk, setMasuk] = useState(!!getToken());

  // Halaman awal = login. Setelah login berhasil baru masuk ke Data Siswa.
  if (!masuk) {
    return <LoginPage onLogin={() => setMasuk(true)} />;
  }

  return (
    <SiswaPage
      onLogout={() => {
        clearToken();
        setMasuk(false);
      }}
    />
  );
}

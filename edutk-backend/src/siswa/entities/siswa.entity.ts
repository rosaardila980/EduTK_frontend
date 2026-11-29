// Entity: representasi data Siswa (tipe data bervariasi: string, Date, enum, boolean, number)
export class Siswa {
  id: number;
  nisn: string; // string (10 digit)
  nama: string; // string
  tanggalLahir: Date; // Date
  jenisKelamin: 'L' | 'P'; // enum
  kelompok: string; // 'A' | 'B'
  namaOrangTua: string; // string
  alamat?: string | null; // opsional
  aktif: boolean; // boolean
  createdAt: Date;
  updatedAt: Date;
}

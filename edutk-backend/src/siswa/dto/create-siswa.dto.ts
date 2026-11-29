import {
  IsBoolean,
  IsDateString,
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
  Matches,
  MinLength,
} from 'class-validator';

export class CreateSiswaDto {
  @IsString()
  @Length(10, 10, { message: 'NISN harus tepat 10 digit' })
  @Matches(/^\d+$/, { message: 'NISN hanya boleh berisi angka' })
  nisn: string;

  @IsString()
  @MinLength(3, { message: 'Nama minimal 3 karakter' })
  nama: string;

  @IsDateString({}, { message: 'tanggalLahir harus format tanggal ISO, mis. 2020-05-17' })
  tanggalLahir: string;

  @IsIn(['L', 'P'], { message: 'jenisKelamin harus L atau P' })
  jenisKelamin: 'L' | 'P';

  @IsIn(['A', 'B'], { message: 'kelompok harus A atau B' })
  kelompok: string;

  @IsString()
  @IsNotEmpty()
  namaOrangTua: string;

  @IsOptional()
  @IsString()
  alamat?: string;

  @IsOptional()
  @IsBoolean()
  aktif?: boolean;
}

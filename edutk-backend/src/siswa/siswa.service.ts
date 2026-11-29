import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSiswaDto } from './dto/create-siswa.dto';
import { UpdateSiswaDto } from './dto/update-siswa.dto';

@Injectable()
export class SiswaService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateSiswaDto) {
    const ada = await this.prisma.siswa.findUnique({ where: { nisn: dto.nisn } });
    if (ada) {
      throw new ConflictException(`NISN ${dto.nisn} sudah terdaftar`);
    }
    return this.prisma.siswa.create({
      data: { ...dto, tanggalLahir: new Date(dto.tanggalLahir) },
    });
  }

  // Query lanjutan (opsional): filter kelompok lewat where
  findAll(kelompok?: string) {
    return this.prisma.siswa.findMany({
      where: kelompok ? { kelompok } : undefined,
      orderBy: { nama: 'asc' },
    });
  }

  // Statistik sederhana: jumlah siswa per kelompok (groupBy + count)
  async statistik() {
    const perKelompok = await this.prisma.siswa.groupBy({
      by: ['kelompok'],
      _count: { _all: true },
    });
    const total = await this.prisma.siswa.count();
    return {
      total,
      perKelompok: perKelompok.map((k) => ({
        kelompok: k.kelompok,
        jumlah: k._count._all,
      })),
    };
  }

  async findOne(id: number) {
    const siswa = await this.prisma.siswa.findUnique({ where: { id } });
    if (!siswa) {
      throw new NotFoundException(`Siswa dengan id ${id} tidak ditemukan`);
    }
    return siswa;
  }

  async update(id: number, dto: UpdateSiswaDto) {
    await this.findOne(id); // lempar 404 jika tidak ada
    if (dto.nisn) {
      const bentrok = await this.prisma.siswa.findFirst({
        where: { nisn: dto.nisn, NOT: { id } },
      });
      if (bentrok) {
        throw new ConflictException(`NISN ${dto.nisn} sudah dipakai siswa lain`);
      }
    }
    return this.prisma.siswa.update({
      where: { id },
      data: {
        ...dto,
        tanggalLahir: dto.tanggalLahir ? new Date(dto.tanggalLahir) : undefined,
      },
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.siswa.delete({ where: { id } });
  }
}

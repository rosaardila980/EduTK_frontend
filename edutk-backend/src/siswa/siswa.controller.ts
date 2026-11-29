import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { SiswaService } from './siswa.service';
import { CreateSiswaDto } from './dto/create-siswa.dto';
import { UpdateSiswaDto } from './dto/update-siswa.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

// Tugas 11: seluruh endpoint siswa privat (wajib token JWT)
@UseGuards(JwtAuthGuard)
@Controller('siswa')
export class SiswaController {
  // Service di-inject lewat constructor (dependency injection)
  constructor(private readonly siswaService: SiswaService) {}

  @Post()
  create(@Body() dto: CreateSiswaDto) {
    return this.siswaService.create(dto);
  }

  @Get()
  findAll(@Query('kelompok') kelompok?: string) {
    return this.siswaService.findAll(kelompok);
  }

  // Harus di atas ':id' supaya tidak dianggap sebagai id
  @Get('statistik')
  statistik() {
    return this.siswaService.statistik();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.siswaService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateSiswaDto) {
    return this.siswaService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.siswaService.remove(id);
  }
}

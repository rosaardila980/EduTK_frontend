import { Module } from '@nestjs/common';
import { SiswaService } from './siswa.service';
import { SiswaController } from './siswa.controller';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [AuthModule], // supaya JwtAuthGuard bisa memakai JwtService
  controllers: [SiswaController],
  providers: [SiswaService],
})
export class SiswaModule {}

import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const ada = await this.prisma.user.findUnique({
      where: { username: dto.username },
    });
    if (ada) throw new ConflictException('Username sudah dipakai');

    // Password di-hash dengan bcrypt (10 salt rounds), tidak disimpan plaintext
    const hash = await bcrypt.hash(dto.password, 10);
    const user = await this.prisma.user.create({
      data: { username: dto.username, password: hash, nama: dto.nama },
    });
    return { id: user.id, username: user.username, nama: user.nama };
  }

  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({
      where: { username: dto.username },
    });
    // Pesan sama untuk "user tidak ada" dan "password salah" agar tidak membocorkan info
    const cocok = user ? await bcrypt.compare(dto.password, user.password) : false;
    if (!user || !cocok) {
      throw new UnauthorizedException('Username atau password salah');
    }

    const payload = { sub: user.id, username: user.username };
    return { accessToken: await this.jwt.signAsync(payload) };
  }
}

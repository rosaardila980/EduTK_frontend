import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly jwt: JwtService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest<Request>();
    const [tipe, token] = req.headers.authorization?.split(' ') ?? [];

    if (tipe !== 'Bearer' || !token) {
      throw new UnauthorizedException('Token tidak ditemukan');
    }
    try {
      // verifyAsync mengecek tanda tangan & masa berlaku token
      (req as any).user = await this.jwt.verifyAsync(token);
    } catch {
      throw new UnauthorizedException('Token tidak valid atau kedaluwarsa');
    }
    return true;
  }
}

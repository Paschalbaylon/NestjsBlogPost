import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { PrismaService } from 'src/prisma.service';
import { JwtModule, JwtModuleOptions } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from './strategies/jwt.strategy';

@Module({
  imports: [
    JwtModule.registerAsync({
      imports: [ConfigModule, PassportModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService): JwtModuleOptions => {
        // Get values from .env
        const secret = configService.get<string>('JWT_SECRET');
        const expiresIn = configService.get<string>('JWT_EXPIRES_IN');

        // Throw error if missing (optional, safer)
        if (!secret) throw new Error('JWT_SECRET not set in .env');
        if (!expiresIn) throw new Error('JWT_EXPIRES_IN not set in .env');

        return {
          secret,
          signOptions: {
            expiresIn: expiresIn as unknown as
              | '1s'
              | '5s'
              | '10s'
              | '30s'
              | '1m'
              | '5m'
              | '10m'
              | '30m'
              | '1h'
              | '2h'
              | '6h'
              | '12h'
              | '1d'
              | '2d'
              | '7d',
          },
        };
      },
    }),
  ],
  controllers: [AuthController],
  providers: [PrismaService, AuthService, JwtStrategy],
  exports: [JwtModule],
})
export class AuthModule {}

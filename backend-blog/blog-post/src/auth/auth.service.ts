import { BadRequestException, Injectable } from '@nestjs/common';
import { SignUpDto } from './dtos/signup.dto';
import { PrismaService } from 'src/prisma.service';
import * as bcrypt from 'bcrypt';
import { SignInDto } from './dtos/signin.dto';
import { JwtService } from '@nestjs/jwt';
import { Role } from './enums/enums.role';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
  ) {}

  // Signup method
  async signup(signUpDto: SignUpDto) {
    const { email, name, password } = signUpDto;

    const foundUser = await this.prisma.users.findUnique({ where: { email } });

    if (foundUser) {
      throw new BadRequestException('User with this email already exists');
    }

    const hashedPassword = await this.hashPassword(password);

    await this.prisma.users.create({
      data: {
        email,
        name,
        hashedPassword,
        role: signUpDto.role ?? Role.AUTHOR,
        //role: Role.USER // Default role is USER
      },
    });
    return { message: 'User created successfully' };
  }

  // Login method
  async login(signInDto: SignInDto) {
    const { email, password } = signInDto;

    const foundUser = await this.prisma.users.findUnique({ where: { email } });

    if (!foundUser) {
      throw new BadRequestException('Wrong credentials');
    }

    const passwordMatches = await this.comparePasswords({
      Password: password,
      hashed: foundUser.hashedPassword,
    });

    if (!passwordMatches) {
      throw new BadRequestException('Wrong credentials');
    }

    const token = await this.generateJwtToken({
      sub: foundUser.id,
      email: foundUser.email,
      role: foundUser.role,
    });

    if (!token) {
      throw new BadRequestException('Error generating token');
    }

    return { message: 'Login successful', token, role: foundUser.role };
  }

  // Logout method
  async logout(id: number) {
    await this.prisma.users.delete({
      where: { id },
    });
    return { message: 'User successfully removed from database.' };
  }

  // Helper methods
  async hashPassword(password: string): Promise<string> {
    const saltRounds = 10;
    return await bcrypt.hash(password, saltRounds);
  }

  async comparePasswords(args: {
    Password: string;
    hashed: string;
  }): Promise<boolean> {
    return await bcrypt.compare(args.Password, args.hashed);
  }

  private async generateJwtToken(payload: {
    sub: number;
    email: string;
    role: string;
  }): Promise<string> {
    return this.jwt.signAsync(payload);
  }
}

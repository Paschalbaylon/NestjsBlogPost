import { Transform } from 'class-transformer';
import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsString,
  MinLength,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Role } from '../enums/enums.role';

export class SignUpDto {
  @ApiProperty()
  @IsEmail({}, { message: 'Invalid email address' })
  public email: string;

  @ApiProperty()
  @Transform(({ value }) => value?.trim())
  @IsNotEmpty()
  @IsString()
  public name: string;

  @ApiProperty()
  @IsEnum(Role)
  public role: Role; //To comment out role after admin creation

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  @MinLength(8, { message: 'Password must be at least 8 characters long' })
  public password: string;
}

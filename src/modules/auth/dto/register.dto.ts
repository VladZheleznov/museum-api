import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';

export class RegisterDto {
  @ApiProperty({ example: 'exampleswag@gmail.com' })
  @IsEmail()
  email!: string;

  @ApiProperty({ maxLength: 3, example: 'Vlad' })
  @IsString()
  @MinLength(3)
  username!: string;

  @ApiProperty({ minLength: 8, example: 'password123' })
  @IsString()
  @MinLength(8)
  password!: string;
}

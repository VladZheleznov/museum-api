import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsEnum, IsOptional, IsString, MinLength } from 'class-validator';
import { UserRole } from 'src/common/enums/user-role.enum';

export class CreateUserDto {
  @ApiProperty({ example: 'exampleuser@gmail.com' })
  @IsEmail()
  email!: string;

  @ApiProperty({ minLength: 3, example: 'username' })
  @IsString()
  @MinLength(3)
  username!: string;

  @ApiProperty({ minLength: 8, example: 'password123' })
  @IsString()
  @MinLength(8)
  password!: string;

  @ApiPropertyOptional({
    enum: UserRole,
    default: UserRole.VISITOR,
  })
  @IsOptional()
  @IsEnum(UserRole)
  role?: UserRole;
}

import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString, MinLength } from 'class-validator';
import { UserRole } from 'src/common/enums/user-role.enum';

export class UpdateUserDto {
  @ApiPropertyOptional({ minLength: 3, example: 'username' })
  @IsOptional()
  @IsString()
  @MinLength(3)
  username?: string;

  @ApiPropertyOptional({
    enum: UserRole,
    default: UserRole.VISITOR,
  })
  @IsOptional()
  @IsEnum(UserRole)
  role?: UserRole;
}

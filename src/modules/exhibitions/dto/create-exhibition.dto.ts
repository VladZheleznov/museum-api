import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsDateString, IsEnum, IsOptional, IsString } from 'class-validator';
import { ExhibitionLocation } from 'src/common/enums/exhibition-location.enum';

export class CreateExhibitionDto {
  @ApiProperty({ example: 'Modern art' })
  @IsString()
  title!: string;

  @ApiProperty({ example: 'New exhibition of modern art' })
  @IsString()
  description!: string;

  @ApiProperty({ enum: ExhibitionLocation, example: ExhibitionLocation.GALLERY_A })
  @IsEnum(ExhibitionLocation)
  location!: ExhibitionLocation;

  @ApiProperty({ example: 'modern art' })
  @IsString()
  theme!: string;

  @ApiProperty({ example: '2026-01-06' })
  @IsDateString()
  startDate!: string;

  @ApiPropertyOptional({ nullable: true, example: '2027-01-07' })
  @IsOptional()
  @IsDateString()
  @Transform(({ value }): unknown => (typeof value === 'string' ? value.trim() || null : value))
  endDate: string | null = null;
}

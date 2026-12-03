import { Transform } from 'class-transformer';
import { IsDateString, IsEnum, IsOptional, IsString } from 'class-validator';
import { ExhibitionLocation } from 'src/common/enums/exhibition-location.enum';

export class CreateExhibitionDto {
  @IsString()
  title!: string;

  @IsString()
  description!: string;

  @IsEnum(ExhibitionLocation)
  location!: ExhibitionLocation;

  @IsString()
  theme!: string;

  @IsDateString()
  startDate!: string;

  @IsOptional()
  @IsDateString()
  @Transform(({ value }): unknown => (typeof value === 'string' ? value.trim() || null : value))
  endDate: string | null = null;
}

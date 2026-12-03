import { Transform } from 'class-transformer';
import { IsDateString, IsEnum, IsOptional, IsString } from 'class-validator';
import { ExhibitCollection, ExhibitLocation } from 'src/common/enums/exhibit.enum';

export class CreateExhibitDto {
  @IsString()
  title!: string;

  @IsString()
  description!: string;

  @IsOptional()
  @IsString()
  @Transform(({ value }): unknown => (typeof value === 'string' ? value.trim() || null : value))
  author: string | null = null;

  @IsEnum(ExhibitCollection)
  collection!: ExhibitCollection;

  @IsEnum(ExhibitLocation)
  location!: ExhibitLocation;

  @IsString()
  imageUrl!: string;

  @IsDateString()
  dateCreated!: string;
}

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsDateString, IsEnum, IsOptional, IsString } from 'class-validator';
import { ExhibitCollection, ExhibitLocation } from 'src/common/enums/exhibit.enum';

export class CreateExhibitDto {
  @ApiProperty({ example: 'Black square' })
  @IsString()
  title!: string;

  @ApiProperty({
    example:
      'A painting by Kazimir Malevich, created in 1915. It is one of the most discussed and well-known paintings in world art.',
  })
  @IsString()
  description!: string;

  @ApiPropertyOptional({ nullable: true, example: 'Kazimir Malevich' })
  @IsOptional()
  @IsString()
  @Transform(({ value }): unknown => (typeof value === 'string' ? value.trim() || null : value))
  author: string | null = null;

  @ApiProperty({ enum: ExhibitCollection, example: ExhibitCollection.CLASSIC })
  @IsEnum(ExhibitCollection)
  collection!: ExhibitCollection;

  @ApiProperty({ enum: ExhibitLocation, example: ExhibitLocation.HALL_1 })
  @IsEnum(ExhibitLocation)
  location!: ExhibitLocation;

  @ApiProperty({
    example:
      'https://www.tate.org.uk/art/artists/kazimir-malevich-1561/five-ways-look-malevichs-black-square',
  })
  @IsString()
  imageUrl!: string;

  @ApiProperty({ example: '1915-01-01' })
  @IsDateString()
  dateCreated!: string;
}

import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, Min, Max, IsString, IsEnum } from 'class-validator';
import { ExhibitCollection, ExhibitLocation } from 'src/common/enums/exhibit.enum';

export enum ExhibitSortBy {
  DATE_CREATED = 'dateCreated',
  TITLE = 'title',
}

export enum ExhibitSortOrder {
  ASC = 'ASC',
  DESC = 'DESC',
}

export class QueryExhibitDto {
  @ApiPropertyOptional({ minimum: 1, default: 1, description: 'Page number' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page: number = 1;

  @ApiPropertyOptional({
    minimum: 1,
    maximum: 100,
    default: 10,
    description: 'Number of records per page',
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit: number = 10;

  @ApiPropertyOptional({ example: 'square', description: 'Search by name' })
  @IsOptional()
  @IsString()
  title?: string;

  @ApiPropertyOptional({ example: 'Malevich', description: 'Search by author' })
  @IsOptional()
  @IsString()
  author?: string;

  @ApiPropertyOptional({ enum: ExhibitCollection, default: ExhibitCollection.CLASSIC })
  @IsOptional()
  @IsEnum(ExhibitCollection)
  collection?: ExhibitCollection;

  @ApiPropertyOptional({ enum: ExhibitLocation, default: ExhibitLocation.HALL_1 })
  @IsOptional()
  @IsEnum(ExhibitLocation)
  location?: ExhibitLocation;

  @ApiPropertyOptional({ enum: ExhibitSortBy, default: ExhibitSortBy.DATE_CREATED })
  @IsOptional()
  @IsEnum(ExhibitSortBy)
  sortBy: ExhibitSortBy = ExhibitSortBy.DATE_CREATED;

  @ApiPropertyOptional({ enum: ExhibitSortOrder, default: ExhibitSortOrder.DESC })
  @IsOptional()
  @IsEnum(ExhibitSortOrder)
  sortOrder: ExhibitSortOrder = ExhibitSortOrder.DESC;
}

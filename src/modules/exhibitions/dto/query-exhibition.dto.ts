import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, Min, Max, IsString, IsEnum, IsDateString } from 'class-validator';

export enum ExhibitionSortBy {
  START_DATE = 'startDate',
  END_DATE = 'endDate',
}

export enum ExhibitionSortOrder {
  ASC = 'ASC',
  DESC = 'DESC',
}

export class QueryExhibitionDto {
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

  @ApiPropertyOptional({ example: 'art', description: 'Search by title' })
  @IsOptional()
  @IsString()
  title?: string;

  @ApiPropertyOptional({ example: '2026-05-05', description: 'Search by startDate' })
  @IsOptional()
  @IsDateString()
  startDate?: string;

  @ApiPropertyOptional({ example: '2026-10-10', description: 'Search by endDate' })
  @IsOptional()
  @IsDateString()
  endDate?: string;

  @ApiPropertyOptional({ example: 'modern' })
  @IsOptional()
  @IsString()
  theme?: string;

  @ApiPropertyOptional({ enum: ExhibitionSortBy, default: ExhibitionSortBy.START_DATE })
  @IsOptional()
  @IsEnum(ExhibitionSortBy)
  sortBy: ExhibitionSortBy = ExhibitionSortBy.START_DATE;

  @ApiPropertyOptional({ enum: ExhibitionSortOrder, default: ExhibitionSortOrder.DESC })
  @IsOptional()
  @IsEnum(ExhibitionSortOrder)
  sortOrder: ExhibitionSortOrder = ExhibitionSortOrder.DESC;
}

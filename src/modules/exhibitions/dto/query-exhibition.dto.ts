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
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit: number = 10;

  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsDateString()
  startDate?: string;

  @IsOptional()
  @IsDateString()
  endDate?: string;

  @IsOptional()
  @IsString()
  theme?: string;

  @IsOptional()
  @IsEnum(ExhibitionSortBy)
  sortBy: ExhibitionSortBy = ExhibitionSortBy.START_DATE;

  @IsOptional()
  @IsEnum(ExhibitionSortOrder)
  sortOrder: ExhibitionSortOrder = ExhibitionSortOrder.DESC;
}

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
  @IsString()
  author?: string;

  @IsOptional()
  @IsEnum(ExhibitCollection)
  collection?: ExhibitCollection;

  @IsOptional()
  @IsEnum(ExhibitLocation)
  location?: ExhibitLocation;

  @IsOptional()
  @IsEnum(ExhibitSortBy)
  sortBy: ExhibitSortBy = ExhibitSortBy.DATE_CREATED;

  @IsOptional()
  @IsEnum(ExhibitSortOrder)
  sortOrder: ExhibitSortOrder = ExhibitSortOrder.DESC;
}

import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, Min, Max, IsEnum, IsDateString, IsUUID } from 'class-validator';
import { TicketStatus, TicketType } from 'src/common/enums/ticket.enum';

export class QueryTicketDto {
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

  @ApiPropertyOptional({ enum: TicketStatus, default: TicketStatus.BOOKED })
  @IsOptional()
  @IsEnum(TicketStatus)
  status?: TicketStatus;

  @ApiPropertyOptional({ enum: TicketType, default: TicketType.ADULT })
  @IsOptional()
  @IsEnum(TicketType)
  type?: TicketType;

  @ApiPropertyOptional({
    example: '76b9773e-6435-4707-b864-2c0376b4d840',
    description: 'Search by user id',
  })
  @IsOptional()
  @IsUUID()
  userId?: string;

  @ApiPropertyOptional({
    example: 'e9e1141a-ffee-49b4-8d29-e196cf8135ca',
    description: 'Search by exhibition id',
  })
  @IsOptional()
  @IsUUID()
  exhibitionId?: string;

  @ApiPropertyOptional({ example: '2026-12-07', description: 'Search by visitDate' })
  @IsOptional()
  @IsDateString()
  visitDate?: string;
}

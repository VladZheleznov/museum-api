import { Type } from 'class-transformer';
import { IsInt, IsOptional, Min, Max, IsEnum, IsDateString, IsUUID } from 'class-validator';
import { TicketStatus, TicketType } from 'src/common/enums/ticket.enum';

export class QueryTicketDto {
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
  @IsEnum(TicketStatus)
  status?: TicketStatus;

  @IsOptional()
  @IsEnum(TicketType)
  type?: TicketStatus;

  @IsOptional()
  @IsUUID()
  userId?: string;

  @IsOptional()
  @IsUUID()
  exhibitionId?: string;

  @IsOptional()
  @IsDateString()
  visitDate?: string;
}

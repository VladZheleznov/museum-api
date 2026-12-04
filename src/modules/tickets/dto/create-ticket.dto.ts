import { Transform } from 'class-transformer';
import { IsDateString, IsEnum, IsOptional, IsUUID } from 'class-validator';
import { TicketType } from 'src/common/enums/ticket.enum';

export class CreateTicketDto {
  @IsOptional()
  @Transform(({ value }): unknown => (typeof value === 'string' ? value.trim() || null : value))
  @IsUUID()
  exhibitionId: string | null = null;

  @IsEnum(TicketType)
  type!: TicketType;

  @IsDateString()
  visitDate!: string;
}

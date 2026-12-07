import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsDateString, IsEnum, IsOptional, IsUUID } from 'class-validator';
import { TicketType } from 'src/common/enums/ticket.enum';

export class CreateTicketDto {
  @ApiProperty({ nullable: true, example: 'e9e1141a-ffee-49b4-8d29-e196cf8135ca' })
  @IsOptional()
  @Transform(({ value }): unknown => (typeof value === 'string' ? value.trim() || null : value))
  @IsUUID()
  exhibitionId: string | null = null;

  @ApiProperty({ enum: TicketType, example: TicketType.ADULT })
  @IsEnum(TicketType)
  type!: TicketType;

  @ApiProperty({ example: '2026-12-07' })
  @IsDateString()
  visitDate!: string;
}

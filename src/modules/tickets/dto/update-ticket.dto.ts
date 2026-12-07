import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum } from 'class-validator';
import { TicketStatus } from 'src/common/enums/ticket.enum';

export class UpdateTicketDto {
  @ApiPropertyOptional({ enum: TicketStatus, default: TicketStatus.VISITED })
  @IsEnum(TicketStatus)
  status!: TicketStatus;
}

import { IsEnum } from 'class-validator';
import { TicketStatus } from 'src/common/enums/ticket.enum';

export class UpdateTicketDto {
  @IsEnum(TicketStatus)
  status!: TicketStatus;
}

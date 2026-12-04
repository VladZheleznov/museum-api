import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  UseGuards,
  Query,
  ParseUUIDPipe,
} from '@nestjs/common';
import { TicketsService } from './tickets.service';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { UpdateTicketDto } from './dto/update-ticket.dto';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/guards/roles/roles.guard';
import { Roles } from 'src/common/decorators/user-roles.decorator';
import { UserRole } from 'src/common/enums/user-role.enum';
import { type ActiveUserPayload, CurrentUser } from 'src/common/decorators/current-user.decorator';
import { QueryTicketDto } from './dto/query-ticket.dto';

@Controller('tickets')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}

  @Post()
  @Roles([UserRole.VISITOR])
  create(@CurrentUser('userId') userId: string, @Body() createTicketDto: CreateTicketDto) {
    return this.ticketsService.create(userId, createTicketDto);
  }

  @Get()
  @Roles([UserRole.ADMIN])
  findAll(@Query() queryTicketDto: QueryTicketDto) {
    return this.ticketsService.findAll(queryTicketDto);
  }

  @Get('my')
  @Roles([UserRole.VISITOR])
  findMyTickets(@CurrentUser('userId') userId: string) {
    return this.ticketsService.findMyTickets(userId);
  }

  @Patch(':id/status')
  @Roles([UserRole.ADMIN])
  update(@Param('id', ParseUUIDPipe) ticketId: string, @Body() updateTicketDto: UpdateTicketDto) {
    return this.ticketsService.update(ticketId, updateTicketDto);
  }

  @Patch(':id/cancel')
  @Roles([UserRole.ADMIN, UserRole.VISITOR])
  cancel(@Param('id', ParseUUIDPipe) ticketId: string, @CurrentUser() user: ActiveUserPayload) {
    return this.ticketsService.cancel(ticketId, user);
  }
}

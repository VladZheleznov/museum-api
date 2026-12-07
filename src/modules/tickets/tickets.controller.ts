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
import {
  ApiBearerAuth,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiForbiddenResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';

@UseGuards(AuthGuard('jwt'), RolesGuard)
@ApiTags('Tickets')
@ApiBearerAuth('access-token')
@Controller('tickets')
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}

  @Post()
  @Roles([UserRole.VISITOR])
  @ApiOperation({ summary: 'Book a ticket' })
  @ApiCreatedResponse({ description: 'Ticket booked' })
  @ApiUnauthorizedResponse({ description: 'Invalid JWT token (401)' })
  @ApiNotFoundResponse({ description: 'Exhibition not found' })
  create(@CurrentUser('userId') userId: string, @Body() createTicketDto: CreateTicketDto) {
    return this.ticketsService.create(userId, createTicketDto);
  }

  @Get()
  @Roles([UserRole.ADMIN])
  @ApiOperation({ summary: 'Get all tickets' })
  @ApiOkResponse({ description: 'List of tickets' })
  @ApiUnauthorizedResponse({ description: 'Invalid JWT token (401)' })
  @ApiForbiddenResponse({ description: 'No permissions' })
  findAll(@Query() queryTicketDto: QueryTicketDto) {
    return this.ticketsService.findAll(queryTicketDto);
  }

  @Get('my')
  @Roles([UserRole.VISITOR])
  @ApiOperation({ summary: 'Get my ticket' })
  @ApiOkResponse({ description: 'My ticket: ' })
  @ApiUnauthorizedResponse({ description: 'Invalid JWT token (401)' })
  @ApiForbiddenResponse({ description: 'No permissions' })
  findMyTickets(@CurrentUser('userId') userId: string) {
    return this.ticketsService.findMyTickets(userId);
  }

  @Patch(':id/status')
  @Roles([UserRole.ADMIN])
  @ApiOperation({ summary: 'Update a ticket status by id' })
  @ApiOkResponse({ description: 'Ticket status updated' })
  @ApiUnauthorizedResponse({ description: 'Invalid JWT token (401)' })
  @ApiForbiddenResponse({ description: 'No permissions' })
  @ApiNotFoundResponse({ description: 'Exhibit not found (404)' })
  update(@Param('id', ParseUUIDPipe) ticketId: string, @Body() updateTicketDto: UpdateTicketDto) {
    return this.ticketsService.update(ticketId, updateTicketDto);
  }

  @Patch(':id/cancel')
  @ApiOperation({ summary: 'Cancel a ticket by id' })
  @ApiOkResponse({ description: 'Ticket canceled' })
  @ApiUnauthorizedResponse({ description: 'Invalid JWT token (401)' })
  @ApiForbiddenResponse({ description: 'No permissions' })
  @ApiNotFoundResponse({ description: 'Exhibit not found (404)' })
  @Roles([UserRole.ADMIN, UserRole.VISITOR])
  cancel(@Param('id', ParseUUIDPipe) ticketId: string, @CurrentUser() user: ActiveUserPayload) {
    return this.ticketsService.cancel(ticketId, user);
  }
}

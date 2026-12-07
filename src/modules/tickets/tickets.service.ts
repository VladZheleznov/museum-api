import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { UpdateTicketDto } from './dto/update-ticket.dto';
import { Ticket } from './entities/ticket.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ExhibitionsService } from '../exhibitions/exhibitions.service';
import { TicketStatus } from 'src/common/enums/ticket.enum';
import { QueryTicketDto } from './dto/query-ticket.dto';
import { PaginatedResult } from 'src/common/interfaces/paginated-result.interface';
import { UserRole } from 'src/common/enums/user-role.enum';
import { ActiveUserPayload } from 'src/common/decorators/current-user.decorator';

@Injectable()
export class TicketsService {
  constructor(
    @InjectRepository(Ticket)
    private readonly ticketsRepository: Repository<Ticket>,
    private readonly exhibitionsService: ExhibitionsService,
  ) {}

  async create(userId: string, createTicketDto: CreateTicketDto): Promise<Ticket> {
    if (createTicketDto.exhibitionId) {
      await this.exhibitionsService.findOneById(createTicketDto.exhibitionId);
    }

    const ticket = this.ticketsRepository.create({
      user: { id: userId },
      exhibitionId: createTicketDto.exhibitionId,
      visitDate: createTicketDto.visitDate,
      status: TicketStatus.BOOKED,
      type: createTicketDto.type,
    });
    return this.ticketsRepository.save(ticket);
  }

  async findAll(queryTicketDto: QueryTicketDto): Promise<PaginatedResult<Ticket>> {
    const { page, limit, status, type, userId, exhibitionId, visitDate } = queryTicketDto;

    const qb = this.ticketsRepository
      .createQueryBuilder('ticket')
      .leftJoinAndSelect('ticket.exhibition', 'exhibition');

    if (status) {
      qb.andWhere('ticket.status = :status', { status });
    }

    if (type) {
      qb.andWhere('ticket.type = :type', { type });
    }

    if (userId) {
      qb.andWhere('ticket.userId = :userId', { userId });
    }

    if (exhibitionId) {
      qb.andWhere('ticket.exhibitionId = :exhibitionId', { exhibitionId });
    }

    if (visitDate) {
      qb.andWhere('ticket.visitDate = :visitDate', { visitDate });
    }

    qb.skip((page - 1) * limit).take(limit);

    const [items, total] = await qb.getManyAndCount();

    return {
      items,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOneById(ticketId: string): Promise<Ticket> {
    const ticket = await this.ticketsRepository.findOne({
      where: { id: ticketId },
      relations: { exhibition: true, user: true },
    });

    if (!ticket) {
      throw new NotFoundException('Ticket not found');
    }

    return ticket;
  }

  async findMyTickets(userId: string): Promise<Ticket[]> {
    return this.ticketsRepository.find({
      where: { user: { id: userId } },
      relations: { exhibition: true },
    });
  }

  async update(ticketId: string, updateTicketDto: UpdateTicketDto): Promise<Ticket> {
    const ticket = await this.findOneById(ticketId);
    ticket.status = updateTicketDto.status;
    return this.ticketsRepository.save(ticket);
  }

  async cancel(ticketId: string, user: ActiveUserPayload): Promise<Ticket> {
    const ticket = await this.findOneById(ticketId);

    if (user.role !== UserRole.ADMIN && ticket.user?.id !== user.userId) {
      throw new ForbiddenException(`You can't cancel another user ticket`);
    }

    if (ticket.status === TicketStatus.VISITED) {
      throw new BadRequestException(`Visited ticket can't be cancelled`);
    }

    ticket.status = TicketStatus.CANCELLED;

    return this.ticketsRepository.save(ticket);
  }
}

import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Review } from './entities/review.entity';
import { Repository, SelectQueryBuilder } from 'typeorm';
import { TicketsService } from '../tickets/tickets.service';
import { ActiveUserPayload } from 'src/common/decorators/current-user.decorator';
import { TicketStatus } from 'src/common/enums/ticket.enum';
import { QueryReviewDto } from './dto/query-review.dto';
import { PaginatedResult } from 'src/common/interfaces/paginated-result.interface';
import { UserRole } from 'src/common/enums/user-role.enum';

@Injectable()
export class ReviewsService {
  constructor(
    @InjectRepository(Review)
    private readonly reviewsRepository: Repository<Review>,
    private readonly ticketsService: TicketsService,
  ) {}

  async create(user: ActiveUserPayload, createReviewDto: CreateReviewDto): Promise<Review> {
    const ticket = await this.ticketsService.findOneById(createReviewDto.ticketId);

    if (ticket.user?.id !== user.userId) {
      throw new ForbiddenException('You can only leave a review for your own ticket.');
    }

    if (ticket.status !== TicketStatus.VISITED) {
      throw new BadRequestException(`Ticket status must be 'Посещён`);
    }

    const existingReview = await this.reviewsRepository.findOneBy({ ticket: { id: ticket.id } });

    if (existingReview) {
      throw new ConflictException('Review already exists for this ticket');
    }

    const review = this.reviewsRepository.create({
      rating: createReviewDto.rating,
      comment: createReviewDto.comment,
      createdAt: new Date(),
      user: { id: user.userId },
      ticket: { id: ticket.id },
    });

    return this.reviewsRepository.save(review);
  }

  async findAll(queryReviewDto: QueryReviewDto): Promise<PaginatedResult<Review>> {
    const { page, limit } = queryReviewDto;

    const qb = this.createReviewQueryBuilder()
      .skip((page - 1) * limit)
      .take(limit);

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

  async findOneByTicket(ticketId: string): Promise<Review[]> {
    return this.createReviewQueryBuilder().where('ticket.id = :ticketId', { ticketId }).getMany();
  }

  async findOneByExhibition(exhibitionId: string): Promise<Review[]> {
    return this.createReviewQueryBuilder(true)
      .where('exhibition.id = :exhibitionId', { exhibitionId })
      .getMany();
  }

  async findMyReviews(userId: string): Promise<Review[]> {
    return this.createReviewQueryBuilder().where('user.id = :userId', { userId }).getMany();
  }

  async remove(user: ActiveUserPayload, reviewId: string): Promise<void> {
    const review = await this.reviewsRepository.findOne({
      where: { id: reviewId },
      relations: { user: true },
    });

    if (!review) {
      throw new NotFoundException('Review not found');
    }

    const isAdmin = user.role === UserRole.ADMIN;
    const isAuthor = review.user?.id === user.userId;

    if (!isAdmin && !isAuthor) {
      throw new ForbiddenException(`You don't have permission to delete another user's review`);
    }

    await this.reviewsRepository.delete({ id: review.id });
  }

  private createReviewQueryBuilder(innerExhibition = false): SelectQueryBuilder<Review> {
    const qb = this.reviewsRepository
      .createQueryBuilder('review')
      .innerJoinAndSelect('review.user', 'user')
      .innerJoinAndSelect('review.ticket', 'ticket');

    if (innerExhibition) {
      qb.innerJoinAndSelect('ticket.exhibition', 'exhibition');
    } else {
      qb.leftJoinAndSelect('ticket.exhibition', 'exhibition');
    }
    return qb.orderBy('review.createdAt', 'DESC');
  }
}

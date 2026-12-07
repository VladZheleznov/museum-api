import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  UseGuards,
  Query,
  ParseUUIDPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ReviewsService } from './reviews.service';
import { CreateReviewDto } from './dto/create-review.dto';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/guards/roles/roles.guard';
import { Roles } from 'src/common/decorators/user-roles.decorator';
import { UserRole } from 'src/common/enums/user-role.enum';
import { type ActiveUserPayload, CurrentUser } from 'src/common/decorators/current-user.decorator';
import { QueryReviewDto } from './dto/query-review.dto';

@Controller('reviews')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  @Post()
  @Roles([UserRole.VISITOR])
  create(@CurrentUser() user: ActiveUserPayload, @Body() createReviewDto: CreateReviewDto) {
    return this.reviewsService.create(user, createReviewDto);
  }

  @Get()
  findAll(@Query() queryReviewDto: QueryReviewDto) {
    return this.reviewsService.findAll(queryReviewDto);
  }

  @Get('ticket/:ticketId')
  findOneByTicket(@Param('ticketId', ParseUUIDPipe) ticketId: string) {
    return this.reviewsService.findOneByTicket(ticketId);
  }

  @Get('exhibition/:exhibitionId')
  findOneByExhibition(@Param('exhibitionId', ParseUUIDPipe) exhibitionId: string) {
    return this.reviewsService.findOneByExhibition(exhibitionId);
  }

  @Get('my')
  @Roles([UserRole.VISITOR])
  findMyReviews(@CurrentUser('userId') userId: string) {
    return this.reviewsService.findMyReviews(userId);
  }

  @Delete(':reviewId')
  @Roles([UserRole.ADMIN, UserRole.VISITOR])
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(
    @CurrentUser() user: ActiveUserPayload,
    @Param('reviewId', ParseUUIDPipe) reviewId: string,
  ) {
    return this.reviewsService.remove(user, reviewId);
  }
}

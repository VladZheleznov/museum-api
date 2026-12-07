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
import {
  ApiBearerAuth,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiForbiddenResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';

@ApiTags('Reviews')
@ApiBearerAuth('access-token')
@Controller('reviews')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  @Post()
  @Roles([UserRole.VISITOR])
  @ApiOperation({ summary: 'Create a review' })
  @ApiCreatedResponse({ description: 'Review created' })
  @ApiUnauthorizedResponse({ description: 'Invalid JWT token (401)' })
  @ApiNotFoundResponse({ description: 'Ticket not found' })
  @ApiConflictResponse({ description: 'Review for this ticket already exist' })
  create(@CurrentUser() user: ActiveUserPayload, @Body() createReviewDto: CreateReviewDto) {
    return this.reviewsService.create(user, createReviewDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all reviews' })
  @ApiOkResponse({ description: 'List of reviews' })
  findAll(@Query() queryReviewDto: QueryReviewDto) {
    return this.reviewsService.findAll(queryReviewDto);
  }

  @Get('ticket/:ticketId')
  @ApiOperation({ summary: 'Get review by ticket id' })
  @ApiOkResponse({ description: 'Review:' })
  findOneByTicket(@Param('ticketId', ParseUUIDPipe) ticketId: string) {
    return this.reviewsService.findOneByTicket(ticketId);
  }

  @Get('exhibition/:exhibitionId')
  @ApiOperation({ summary: 'Get review by exhibition id' })
  @ApiOkResponse({ description: 'Review:' })
  findOneByExhibition(@Param('exhibitionId', ParseUUIDPipe) exhibitionId: string) {
    return this.reviewsService.findOneByExhibition(exhibitionId);
  }

  @Get('my')
  @Roles([UserRole.VISITOR])
  @ApiOperation({ summary: 'Get my review' })
  @ApiOkResponse({ description: 'My review: ' })
  @ApiUnauthorizedResponse({ description: 'Invalid JWT token (401)' })
  @ApiForbiddenResponse({ description: 'No permissions' })
  findMyReviews(@CurrentUser('userId') userId: string) {
    return this.reviewsService.findMyReviews(userId);
  }

  @Delete(':reviewId')
  @Roles([UserRole.ADMIN, UserRole.VISITOR])
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete review by id' })
  @ApiNoContentResponse({ description: 'Review deleted' })
  @ApiUnauthorizedResponse({ description: 'Invalid JWT token (401)' })
  @ApiForbiddenResponse({ description: 'No permissions' })
  @ApiNotFoundResponse({ description: 'Review not found (404)' })
  remove(
    @CurrentUser() user: ActiveUserPayload,
    @Param('reviewId', ParseUUIDPipe) reviewId: string,
  ) {
    return this.reviewsService.remove(user, reviewId);
  }
}

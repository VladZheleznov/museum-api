import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Query,
  ParseUUIDPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ExhibitionsService } from './exhibitions.service';
import { CreateExhibitionDto } from './dto/create-exhibition.dto';
import { UpdateExhibitionDto } from './dto/update-exhibition.dto';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/guards/roles/roles.guard';
import { UserRole } from 'src/common/enums/user-role.enum';
import { Roles } from 'src/common/decorators/user-roles.decorator';
import { QueryExhibitionDto } from './dto/query-exhibition.dto';
import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiForbiddenResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';

@Controller('exhibitions')
export class ExhibitionsController {
  constructor(private readonly exhibitionsService: ExhibitionsService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles([UserRole.ADMIN, UserRole.CURATOR])
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Create a new exhibition' })
  @ApiCreatedResponse({ description: 'Exhibition created' })
  @ApiUnauthorizedResponse({ description: 'Invalid JWT token (401)' })
  @ApiForbiddenResponse({ description: 'No permissions' })
  create(@Body() createExhibitionDto: CreateExhibitionDto) {
    return this.exhibitionsService.create(createExhibitionDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all exhibitionss' })
  @ApiOkResponse({ description: 'List of exhibitions' })
  findAll(@Query() queryExhibitionDto: QueryExhibitionDto) {
    return this.exhibitionsService.findAll(queryExhibitionDto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get exhibition by id' })
  @ApiOkResponse({ description: 'Exhibition:' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.exhibitionsService.findOneById(id);
  }

  @Patch(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles([UserRole.ADMIN, UserRole.CURATOR])
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Update exhibition by id' })
  @ApiOkResponse({ description: 'Exhibition updated' })
  @ApiUnauthorizedResponse({ description: 'Invalid JWT token (401)' })
  @ApiForbiddenResponse({ description: 'No permissions' })
  @ApiNotFoundResponse({ description: 'Exhibition not found (404)' })
  update(@Param('id', ParseUUIDPipe) id: string, @Body() updateExhibitionDto: UpdateExhibitionDto) {
    return this.exhibitionsService.update(id, updateExhibitionDto);
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles([UserRole.ADMIN, UserRole.CURATOR])
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Delete exhibition by id' })
  @ApiNoContentResponse({ description: 'Exhibition deleted' })
  @ApiUnauthorizedResponse({ description: 'Invalid JWT token (401)' })
  @ApiForbiddenResponse({ description: 'No permissions' })
  @ApiNotFoundResponse({ description: 'Exhibition not found (404)' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.exhibitionsService.remove(id);
  }
}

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
import { ExhibitsService } from './exhibits.service';
import { CreateExhibitDto } from './dto/create-exhibit.dto';
import { UpdateExhibitDto } from './dto/update-exhibit.dto';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/guards/roles/roles.guard';
import { UserRole } from 'src/common/enums/user-role.enum';
import { Roles } from 'src/common/decorators/user-roles.decorator';
import { QueryExhibitDto } from './dto/query-exhibit.dto';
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

@Controller('exhibits')
export class ExhibitsController {
  constructor(private readonly exhibitsService: ExhibitsService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles([UserRole.ADMIN, UserRole.CURATOR])
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Create a new exhibit' })
  @ApiCreatedResponse({ description: 'Exhibit created' })
  @ApiUnauthorizedResponse({ description: 'Invalid JWT token (401)' })
  @ApiForbiddenResponse({ description: 'No permissions' })
  create(@Body() createExhibitDto: CreateExhibitDto) {
    return this.exhibitsService.create(createExhibitDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all exhibits' })
  @ApiOkResponse({ description: 'List of exhibits' })
  findAll(@Query() queryExhibitDto: QueryExhibitDto) {
    return this.exhibitsService.findAll(queryExhibitDto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get exhibit by id' })
  @ApiOkResponse({ description: 'Exhibit:' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.exhibitsService.findOneById(id);
  }

  @Patch(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles([UserRole.ADMIN, UserRole.CURATOR])
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Update exhibit by id' })
  @ApiOkResponse({ description: 'Exhibit updated' })
  @ApiUnauthorizedResponse({ description: 'Invalid JWT token (401)' })
  @ApiForbiddenResponse({ description: 'No permissions' })
  @ApiNotFoundResponse({ description: 'Exhibit not found (404)' })
  update(@Param('id', ParseUUIDPipe) id: string, @Body() updateExhibitDto: UpdateExhibitDto) {
    return this.exhibitsService.update(id, updateExhibitDto);
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles([UserRole.ADMIN, UserRole.CURATOR])
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Delete exhibit by id' })
  @ApiNoContentResponse({ description: 'Exhibit deleted' })
  @ApiUnauthorizedResponse({ description: 'Invalid JWT token (401)' })
  @ApiForbiddenResponse({ description: 'No permissions' })
  @ApiNotFoundResponse({ description: 'Exhibit not found (404)' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.exhibitsService.remove(id);
  }
}

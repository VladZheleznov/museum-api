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

@Controller('exhibits')
export class ExhibitsController {
  constructor(private readonly exhibitsService: ExhibitsService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles([UserRole.ADMIN, UserRole.CURATOR])
  create(@Body() createExhibitDto: CreateExhibitDto) {
    return this.exhibitsService.create(createExhibitDto);
  }

  @Get()
  findAll(@Query() queryExhibitDto: QueryExhibitDto) {
    return this.exhibitsService.findAll(queryExhibitDto);
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.exhibitsService.findOneById(id);
  }

  @Patch(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles([UserRole.ADMIN, UserRole.CURATOR])
  update(@Param('id', ParseUUIDPipe) id: string, @Body() updateExhibitDto: UpdateExhibitDto) {
    return this.exhibitsService.update(id, updateExhibitDto);
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles([UserRole.ADMIN, UserRole.CURATOR])
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.exhibitsService.remove(id);
  }
}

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
} from '@nestjs/common';
import { ExhibitionsService } from './exhibitions.service';
import { CreateExhibitionDto } from './dto/create-exhibition.dto';
import { UpdateExhibitionDto } from './dto/update-exhibition.dto';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/guards/roles/roles.guard';
import { UserRole } from 'src/common/enums/user-role.enum';
import { Roles } from 'src/common/decorators/user-roles.decorator';
import { QueryExhibitionDto } from './dto/query-exhibition.dto';

@Controller('exhibitions')
export class ExhibitionsController {
  constructor(private readonly exhibitionsService: ExhibitionsService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles([UserRole.ADMIN, UserRole.CURATOR])
  create(@Body() createExhibitionDto: CreateExhibitionDto) {
    return this.exhibitionsService.create(createExhibitionDto);
  }

  @Get()
  findAll(@Query() queryExhibitionDto: QueryExhibitionDto) {
    return this.exhibitionsService.findAll(queryExhibitionDto);
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.exhibitionsService.findOneById(id);
  }

  @Patch(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles([UserRole.ADMIN, UserRole.CURATOR])
  update(@Param('id', ParseUUIDPipe) id: string, @Body() updateExhibitionDto: UpdateExhibitionDto) {
    return this.exhibitionsService.update(id, updateExhibitionDto);
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles([UserRole.ADMIN, UserRole.CURATOR])
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.exhibitionsService.remove(id);
  }
}

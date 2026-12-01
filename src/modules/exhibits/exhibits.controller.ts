import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ExhibitsService } from './exhibits.service';
import { CreateExhibitDto } from './dto/create-exhibit.dto';
import { UpdateExhibitDto } from './dto/update-exhibit.dto';

@Controller('exhibits')
export class ExhibitsController {
  constructor(private readonly exhibitsService: ExhibitsService) {}

  @Post()
  create(@Body() createExhibitDto: CreateExhibitDto) {
    return this.exhibitsService.create(createExhibitDto);
  }

  @Get()
  findAll() {
    return this.exhibitsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.exhibitsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateExhibitDto: UpdateExhibitDto) {
    return this.exhibitsService.update(+id, updateExhibitDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.exhibitsService.remove(+id);
  }
}

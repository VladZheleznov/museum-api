import { Injectable } from '@nestjs/common';
import { CreateExhibitDto } from './dto/create-exhibit.dto';
import { UpdateExhibitDto } from './dto/update-exhibit.dto';

@Injectable()
export class ExhibitsService {
  create(_createExhibitDto: CreateExhibitDto) {
    return 'This action adds a new exhibit';
  }

  findAll() {
    return `This action returns all exhibits`;
  }

  findOne(id: number) {
    return `This action returns a #${id} exhibit`;
  }

  update(id: number, _updateExhibitDto: UpdateExhibitDto) {
    return `This action updates a #${id} exhibit`;
  }

  remove(id: number) {
    return `This action removes a #${id} exhibit`;
  }
}

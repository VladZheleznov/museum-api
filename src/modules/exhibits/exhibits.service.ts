import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateExhibitDto } from './dto/create-exhibit.dto';
import { UpdateExhibitDto } from './dto/update-exhibit.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Exhibit } from './entities/exhibit.entity';
import { Repository } from 'typeorm';
import { QueryExhibitDto } from './dto/query-exhibit.dto';
import { PaginatedResult } from 'src/common/interfaces/paginated-result.interface';

@Injectable()
export class ExhibitsService {
  constructor(
    @InjectRepository(Exhibit)
    private readonly exhibitsRepository: Repository<Exhibit>,
  ) {}

  async create(createExhibitDto: CreateExhibitDto): Promise<Exhibit> {
    const exhibit = this.exhibitsRepository.create({
      title: createExhibitDto.title,
      description: createExhibitDto.description,
      author: createExhibitDto.author,
      collection: createExhibitDto.collection,
      location: createExhibitDto.location,
      imageUrl: createExhibitDto.imageUrl,
      dateCreated: createExhibitDto.dateCreated,
    });

    return this.exhibitsRepository.save(exhibit);
  }

  async findAll(queryExhibitDto: QueryExhibitDto): Promise<PaginatedResult<Exhibit>> {
    const { page, limit, title, author, collection, location, sortBy, sortOrder } = queryExhibitDto;

    const qb = this.exhibitsRepository.createQueryBuilder('exhibit');

    if (title) {
      qb.andWhere('exhibit.title ILIKE :title', { title: `%${title}%` });
    }

    if (author) {
      qb.andWhere('exhibit.author ILIKE :author', { author: `%${author}%` });
    }

    if (collection) {
      qb.andWhere('exhibit.collection = :collection', { collection });
    }

    if (location) {
      qb.andWhere('exhibit.location = :location', { location });
    }

    qb.orderBy(`exhibit.${sortBy}`, sortOrder)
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

  async findOneById(id: string): Promise<Exhibit> {
    const exhibit = await this.exhibitsRepository.findOneBy({ id });

    if (!exhibit) {
      throw new NotFoundException('Exhibit not found');
    }

    return exhibit;
  }

  async update(id: string, updateExhibitDto: UpdateExhibitDto): Promise<Exhibit> {
    const exhibit = await this.findOneById(id);
    Object.assign(exhibit, updateExhibitDto);
    return this.exhibitsRepository.save(exhibit);
  }

  async remove(id: string): Promise<void> {
    const exhibit = await this.findOneById(id);
    await this.exhibitsRepository.remove(exhibit);
  }
}

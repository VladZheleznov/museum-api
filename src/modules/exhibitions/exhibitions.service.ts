import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateExhibitionDto } from './dto/create-exhibition.dto';
import { UpdateExhibitionDto } from './dto/update-exhibition.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Exhibition } from './entities/exhibition.entity';
import { Repository } from 'typeorm';
import { ExhibitionSortBy, QueryExhibitionDto } from './dto/query-exhibition.dto';
import { PaginatedResult } from 'src/common/interfaces/paginated-result.interface';

@Injectable()
export class ExhibitionsService {
  constructor(
    @InjectRepository(Exhibition)
    private readonly exhibitionsRepository: Repository<Exhibition>,
  ) {}

  async create(createExhibitionDto: CreateExhibitionDto): Promise<Exhibition> {
    const exhibition = this.exhibitionsRepository.create({
      title: createExhibitionDto.title,
      description: createExhibitionDto.description,
      location: createExhibitionDto.location,
      theme: createExhibitionDto.theme,
      startDate: createExhibitionDto.startDate,
      endDate: createExhibitionDto.endDate,
    });

    return this.exhibitionsRepository.save(exhibition);
  }

  async findAll(queryExhibitionDto: QueryExhibitionDto): Promise<PaginatedResult<Exhibition>> {
    const { page, limit, title, startDate, endDate, theme, sortBy, sortOrder } = queryExhibitionDto;

    const qb = this.exhibitionsRepository.createQueryBuilder('exhibition');

    if (title) {
      qb.andWhere('exhibition.title ILIKE :title', { title: `%${title}%` });
    }

    if (theme) {
      qb.andWhere('exhibition.theme ILIKE :theme', { theme: `%${theme}%` });
    }

    if (startDate) {
      qb.andWhere('(exhibition.endDate IS NULL OR exhibition.endDate >= :startDate)', {
        startDate,
      });
    }

    if (endDate) {
      qb.andWhere('exhibition.startDate <= :endDate', { endDate });
    }

    qb.orderBy(
      `exhibition.${sortBy}`,
      sortOrder,
      sortBy === ExhibitionSortBy.END_DATE ? 'NULLS LAST' : undefined,
    )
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

  async findOneById(id: string): Promise<Exhibition> {
    const exhibition = await this.exhibitionsRepository.findOneBy({ id });

    if (!exhibition) {
      throw new NotFoundException('Exhibition not found');
    }

    return exhibition;
  }

  async update(id: string, updateExhibitionDto: UpdateExhibitionDto): Promise<Exhibition> {
    const exhibition = await this.findOneById(id);
    Object.assign(exhibition, updateExhibitionDto);
    return this.exhibitionsRepository.save(exhibition);
  }

  async remove(id: string): Promise<void> {
    const exhibition = await this.findOneById(id);
    await this.exhibitionsRepository.remove(exhibition);
  }
}

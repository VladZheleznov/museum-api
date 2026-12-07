import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import * as bcrypt from 'bcrypt';
import { UserRole } from 'src/common/enums/user-role.enum';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {}

  async onModuleInit() {
    await this.seedSuperuser();
  }

  private async seedSuperuser() {
    const email = process.env.SUPERUSER_EMAIL?.toLowerCase().trim();
    const password = process.env.SUPERUSER_PASSWORD;

    if (!email || !password) return;

    const existing = await this.usersRepository.findOne({ where: { email } });
    if (existing) return;

    const passwordHash = await bcrypt.hash(password, 10);
    const superuser = this.usersRepository.create({
      email,
      username: UserRole.ADMIN,
      passwordHash,
      role: UserRole.ADMIN,
    });

    await this.usersRepository.save(superuser);
  }

  async create(createUserDto: CreateUserDto): Promise<User> {
    const email = createUserDto.email.toLowerCase().trim();
    const existingByEmail = await this.usersRepository.findOneBy({ email });
    if (existingByEmail) {
      throw new ConflictException('User with this email already exists');
    }

    const passwordHash = await bcrypt.hash(createUserDto.password, 10);
    const user = this.usersRepository.create({
      email,
      username: createUserDto.username,
      passwordHash,
      role: createUserDto.role ?? UserRole.VISITOR,
    });

    return this.usersRepository.save(user);
  }

  async findAll(): Promise<User[]> {
    return this.usersRepository.find();
  }

  async findOneById(id: string): Promise<User> {
    const user = await this.usersRepository.findOneBy({ id });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  async findOneByEmailWithPassword(email: string): Promise<User | null> {
    return this.usersRepository
      .createQueryBuilder('user')
      .addSelect('user.passwordHash')
      .where('user.email = :email', { email })
      .getOne();
  }

  async update(id: string, updateUserDto: UpdateUserDto): Promise<User> {
    const user = await this.findOneById(id);
    if (updateUserDto.username !== undefined) {
      user.username = updateUserDto.username;
    }
    if (updateUserDto.role !== undefined) {
      user.role = updateUserDto.role;
    }

    return this.usersRepository.save(user);
  }

  async remove(id: string) {
    const user = await this.findOneById(id);
    await this.usersRepository.remove(user);
  }
}

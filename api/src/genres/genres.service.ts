import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { CreateGenreDto } from './dto/create-genre.dto';
import { UpdateGenreDto } from './dto/update-genre.dto';

@Injectable()
export class GenresService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateGenreDto) {
    const existingGenre = await this.prisma.genre.findUnique({
      where: { name: data.name },
    });

    if (existingGenre) {
      throw new ConflictException('Genre already exists');
    }

    return this.prisma.genre.create({
      data: {
        name: data.name,
        description: data.description,
      },
    });
  }

  async findAll() {
    return this.prisma.genre.findMany({
      include: { books: true },
      orderBy: { name: 'asc' },
    });
  }

  async findOne(id: number) {
    const genre = await this.prisma.genre.findUnique({
      where: { id },
      include: { books: true },
    });

    if (!genre) {
      throw new NotFoundException(`Genre with ID ${id} not found`);
    }

    return genre;
  }

  async update(id: number, data: UpdateGenreDto) {
    await this.findOne(id);

    if (data.name) {
      const existingGenre = await this.prisma.genre.findUnique({
        where: { name: data.name },
      });

      if (existingGenre && existingGenre.id !== id) {
        throw new ConflictException('Genre already exists');
      }
    }

    return this.prisma.genre.update({
      where: { id },
      data,
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.genre.delete({
      where: { id },
    });
  }
}
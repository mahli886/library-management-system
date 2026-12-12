import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';
import { BookingStatus } from '@prisma/client';

@Injectable()
export class BookingsService {
  constructor(private prisma: PrismaService) {}

  // Create a booking with a server-side conflict check
  async create(userId: number, dto: CreateBookingDto) {
    const startTime = new Date(dto.startTime);
    const endTime = new Date(dto.endTime);

    if (endTime <= startTime) {
      throw new BadRequestException(
        'End time must be after start time',
      );
    }

    const space = await this.prisma.space.findUnique({
      where: { id: dto.spaceId },
    });

    if (!space) {
      throw new NotFoundException('Space not found');
    }

    const conflict = await this.prisma.booking.findFirst({
      where: {
        spaceId: dto.spaceId,
        status: {
          in: [BookingStatus.PENDING, BookingStatus.CONFIRMED],
        },
        startTime: {
          lt: endTime,
        },
        endTime: {
          gt: startTime,
        },
      },
    });

    if (conflict) {
      throw new ConflictException(
        'This space is already booked during the selected time',
      );
    }

    return this.prisma.booking.create({
      data: {
        userId,
        spaceId: dto.spaceId,
        startTime,
        endTime,
      },
      include: {
        space: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  // Patrons view only their own bookings
  async findMine(userId: number) {
    return this.prisma.booking.findMany({
      where: {
        userId,
      },
      include: {
        space: true,
      },
      orderBy: {
        startTime: 'desc',
      },
    });
  }

  // Librarians view all bookings
  async findAll() {
    return this.prisma.booking.findMany({
      include: {
        space: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: {
        startTime: 'desc',
      },
    });
  }

  // Librarians confirm or cancel bookings
  async update(id: number, dto: UpdateBookingDto) {
    const booking = await this.prisma.booking.findUnique({
      where: { id },
    });

    if (!booking) {
      throw new NotFoundException('Booking not found');
    }

    if (
      booking.status === BookingStatus.CANCELLED &&
      dto.status === BookingStatus.CONFIRMED
    ) {
      throw new BadRequestException(
        'Cancelled bookings cannot be confirmed',
      );
    }

    return this.prisma.booking.update({
      where: { id },
      data: {
        status: dto.status,
      },
      include: {
        space: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }
}
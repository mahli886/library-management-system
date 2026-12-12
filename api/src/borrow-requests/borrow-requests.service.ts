import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto';
import { BorrowStatus } from '@prisma/client';
import { calculateFine } from './fine-calculator';

@Injectable()
export class BorrowRequestsService {
  constructor(private prisma: PrismaService) {}

  // Patron creates a borrowing request
  async create(userId: number, dto: CreateBorrowRequestDto) {
    const book = await this.prisma.book.findUnique({
      where: { id: dto.bookId },
    });

    if (!book) {
      throw new NotFoundException('Book not found');
    }

    const activeRequests = await this.prisma.borrowRequest.count({
      where: {
        bookId: dto.bookId,
        status: {
          in: [BorrowStatus.APPROVED, BorrowStatus.BORROWED],
        },
      },
    });

    if (activeRequests >= book.totalCopies) {
      throw new BadRequestException('No copies are currently available');
    }

    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 14);

    return this.prisma.borrowRequest.create({
      data: {
        userId,
        bookId: dto.bookId,
        dueDate,
      },
      include: {
        book: true,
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

  // Patron views their own borrowing requests
  async findMine(userId: number) {
    return this.prisma.borrowRequest.findMany({
      where: {
        userId,
      },
      include: {
        book: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  // Librarian views all borrowing requests
  async findAll() {
    return this.prisma.borrowRequest.findMany({
      include: {
        book: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  // Librarian updates request status
  async update(id: number, dto: UpdateBorrowRequestDto) {
    const request = await this.prisma.borrowRequest.findUnique({
      where: { id },
    });

    if (!request) {
      throw new NotFoundException('Borrow request not found');
    }

    const isReturning = dto.status === BorrowStatus.RETURNED;

    if (
      isReturning &&
      request.status !== BorrowStatus.BORROWED
    ) {
      throw new BadRequestException(
        'Only borrowed books can be marked as returned',
      );
    }

    const returnDate = isReturning ? new Date() : undefined;

    const fineAmount = isReturning
      ? calculateFine(request.dueDate, returnDate!, 1000)
      : request.fineAmount;

    return this.prisma.borrowRequest.update({
      where: { id },
      data: {
        status: dto.status,
        ...(isReturning && {
          returnDate,
          fineAmount,
        }),
      },
      include: {
        book: true,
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
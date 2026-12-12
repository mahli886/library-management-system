import { Test, TestingModule } from '@nestjs/testing';
import {
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';

import { BorrowRequestsService } from './borrow-requests.service';
import { PrismaService } from '../prisma/prisma.service';
import { BorrowStatus } from '@prisma/client';

describe('BorrowRequestsService', () => {
  let service: BorrowRequestsService;

  const mockPrismaService = {
    book: {
      findUnique: jest.fn(),
    },
    borrowRequest: {
      count: jest.fn(),
      create: jest.fn(),
      findMany: jest.fn(),
      findUnique: jest.fn(),
      update: jest.fn(),
    },
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BorrowRequestsService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<BorrowRequestsService>(
      BorrowRequestsService,
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    const dto = { bookId: 1 };

    it('should create a borrowing request successfully', async () => {
      mockPrismaService.book.findUnique.mockResolvedValue({
        id: 1,
        title: 'The Alchemist',
        totalCopies: 3,
      });

      mockPrismaService.borrowRequest.count.mockResolvedValue(0);

      const createdRequest = {
        id: 1,
        userId: 5,
        bookId: 1,
        status: BorrowStatus.PENDING,
      };

      mockPrismaService.borrowRequest.create.mockResolvedValue(
        createdRequest,
      );

      const result = await service.create(5, dto);

      expect(result).toEqual(createdRequest);

      expect(
        mockPrismaService.borrowRequest.create,
      ).toHaveBeenCalled();

      const createCall =
        mockPrismaService.borrowRequest.create.mock.calls[0][0];

      expect(createCall.data.userId).toBe(5);
      expect(createCall.data.bookId).toBe(1);
      expect(createCall.data.dueDate).toBeInstanceOf(Date);
    });

    it('should reject a request when the book does not exist', async () => {
      mockPrismaService.book.findUnique.mockResolvedValue(null);

      await expect(
        service.create(5, dto),
      ).rejects.toThrow(NotFoundException);

      expect(
        mockPrismaService.borrowRequest.create,
      ).not.toHaveBeenCalled();
    });

    it('should reject a request when no copies are available', async () => {
      mockPrismaService.book.findUnique.mockResolvedValue({
        id: 1,
        title: 'The Alchemist',
        totalCopies: 2,
      });

      mockPrismaService.borrowRequest.count.mockResolvedValue(2);

      await expect(
        service.create(5, dto),
      ).rejects.toThrow(BadRequestException);

      expect(
        mockPrismaService.borrowRequest.create,
      ).not.toHaveBeenCalled();
    });
  });

  describe('findMine', () => {
    it('should return borrowing requests belonging to a user', async () => {
      const requests = [
        { id: 1, userId: 5, bookId: 1 },
      ];

      mockPrismaService.borrowRequest.findMany.mockResolvedValue(
        requests,
      );

      const result = await service.findMine(5);

      expect(result).toEqual(requests);

      expect(
        mockPrismaService.borrowRequest.findMany,
      ).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { userId: 5 },
        }),
      );
    });
  });

  describe('findAll', () => {
    it('should return all borrowing requests', async () => {
      const requests = [
        { id: 1, userId: 5, bookId: 1 },
        { id: 2, userId: 6, bookId: 2 },
      ];

      mockPrismaService.borrowRequest.findMany.mockResolvedValue(
        requests,
      );

      const result = await service.findAll();

      expect(result).toEqual(requests);

      expect(
        mockPrismaService.borrowRequest.findMany,
      ).toHaveBeenCalled();
    });
  });

  describe('update', () => {
    it('should reject an update when the request does not exist', async () => {
      mockPrismaService.borrowRequest.findUnique.mockResolvedValue(
        null,
      );

      await expect(
        service.update(1, {
          status: BorrowStatus.APPROVED,
        }),
      ).rejects.toThrow(NotFoundException);
    });

    it('should reject returning a book that was not borrowed', async () => {
      mockPrismaService.borrowRequest.findUnique.mockResolvedValue({
        id: 1,
        status: BorrowStatus.PENDING,
        dueDate: new Date(),
      });

      await expect(
        service.update(1, {
          status: BorrowStatus.RETURNED,
        }),
      ).rejects.toThrow(BadRequestException);

      expect(
        mockPrismaService.borrowRequest.update,
      ).not.toHaveBeenCalled();
    });

    it('should update a borrowing request successfully', async () => {
      mockPrismaService.borrowRequest.findUnique.mockResolvedValue({
        id: 1,
        status: BorrowStatus.PENDING,
      });

      const updatedRequest = {
        id: 1,
        status: BorrowStatus.APPROVED,
      };

      mockPrismaService.borrowRequest.update.mockResolvedValue(
        updatedRequest,
      );

      const result = await service.update(1, {
        status: BorrowStatus.APPROVED,
      });

      expect(result).toEqual(updatedRequest);

      expect(
        mockPrismaService.borrowRequest.update,
      ).toHaveBeenCalled();
    });

    it('should mark a borrowed book as returned and calculate its fine', async () => {
      const dueDate = new Date(
        Date.now() - 3 * 24 * 60 * 60 * 1000,
      );

      mockPrismaService.borrowRequest.findUnique.mockResolvedValue({
        id: 1,
        status: BorrowStatus.BORROWED,
        dueDate,
      });

      mockPrismaService.borrowRequest.update.mockImplementation(
        async ({ data }) => ({
          id: 1,
          status: data.status,
          returnDate: data.returnDate,
          fineAmount: data.fineAmount,
        }),
      );

      const result = await service.update(1, {
        status: BorrowStatus.RETURNED,
      });

      expect(result.status).toBe(BorrowStatus.RETURNED);
      expect(result.returnDate).toBeInstanceOf(Date);
      expect(typeof result.fineAmount).toBe('number');

      expect(
        mockPrismaService.borrowRequest.update,
      ).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({
            status: BorrowStatus.RETURNED,
            returnDate: expect.any(Date),
            fineAmount: expect.any(Number),
          }),
        }),
      );
    });
  });
});
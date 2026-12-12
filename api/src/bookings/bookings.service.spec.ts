import { Test, TestingModule } from '@nestjs/testing';
import {
  BadRequestException,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';

import { BookingsService } from './bookings.service';
import { PrismaService } from '../prisma/prisma.service';
import { BookingStatus } from '@prisma/client';

describe('BookingsService', () => {
  let service: BookingsService;

  const mockPrismaService = {
    space: {
      findUnique: jest.fn(),
    },
    booking: {
      findFirst: jest.fn(),
      findUnique: jest.fn(),
      findMany: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
    },
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BookingsService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<BookingsService>(BookingsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    const dto = {
      spaceId: 1,
      startTime: '2026-12-15T09:00:00.000Z',
      endTime: '2026-12-15T10:00:00.000Z',
    };

    it('should create a booking successfully', async () => {
      const space = { id: 1, name: 'Study Room' };
      const booking = { id: 1, ...dto, userId: 5 };

      mockPrismaService.space.findUnique.mockResolvedValue(space);
      mockPrismaService.booking.findFirst.mockResolvedValue(null);
      mockPrismaService.booking.create.mockResolvedValue(booking);

      const result = await service.create(5, dto);

      expect(result).toEqual(booking);

      expect(mockPrismaService.booking.create).toHaveBeenCalled();
    });

    it('should reject a booking when end time is before start time', async () => {
      const invalidDto = {
        ...dto,
        startTime: '2026-12-15T10:00:00.000Z',
        endTime: '2026-12-15T09:00:00.000Z',
      };

      await expect(
        service.create(5, invalidDto),
      ).rejects.toThrow(BadRequestException);

      expect(
        mockPrismaService.space.findUnique,
      ).not.toHaveBeenCalled();
    });

    it('should reject a booking when the space does not exist', async () => {
      mockPrismaService.space.findUnique.mockResolvedValue(null);

      await expect(
        service.create(5, dto),
      ).rejects.toThrow(NotFoundException);

      expect(
        mockPrismaService.booking.create,
      ).not.toHaveBeenCalled();
    });

    it('should reject overlapping bookings', async () => {
      mockPrismaService.space.findUnique.mockResolvedValue({
        id: 1,
        name: 'Study Room',
      });

      mockPrismaService.booking.findFirst.mockResolvedValue({
        id: 10,
        status: BookingStatus.CONFIRMED,
      });

      await expect(
        service.create(5, dto),
      ).rejects.toThrow(ConflictException);

      expect(
        mockPrismaService.booking.create,
      ).not.toHaveBeenCalled();
    });
  });

  describe('findAll', () => {
    it('should return all bookings', async () => {
      const bookings = [
        { id: 1, status: BookingStatus.PENDING },
        { id: 2, status: BookingStatus.CONFIRMED },
      ];

      mockPrismaService.booking.findMany.mockResolvedValue(bookings);

      const result = await service.findAll();

      expect(result).toEqual(bookings);
      expect(
        mockPrismaService.booking.findMany,
      ).toHaveBeenCalled();
    });
  });

  describe('update', () => {
    it('should reject updating a booking that does not exist', async () => {
      mockPrismaService.booking.findUnique.mockResolvedValue(null);

      await expect(
        service.update(1, { status: BookingStatus.CONFIRMED }),
      ).rejects.toThrow(NotFoundException);
    });

    it('should not allow a cancelled booking to be confirmed', async () => {
      mockPrismaService.booking.findUnique.mockResolvedValue({
        id: 1,
        status: BookingStatus.CANCELLED,
      });

      await expect(
        service.update(1, { status: BookingStatus.CONFIRMED }),
      ).rejects.toThrow(BadRequestException);

      expect(
        mockPrismaService.booking.update,
      ).not.toHaveBeenCalled();
    });

    it('should update a booking successfully', async () => {
      mockPrismaService.booking.findUnique.mockResolvedValue({
        id: 1,
        status: BookingStatus.PENDING,
      });

      const updatedBooking = {
        id: 1,
        status: BookingStatus.CONFIRMED,
      };

      mockPrismaService.booking.update.mockResolvedValue(updatedBooking);

      const result = await service.update(1, {
        status: BookingStatus.CONFIRMED,
      });

      expect(result).toEqual(updatedBooking);

      expect(
        mockPrismaService.booking.update,
      ).toHaveBeenCalled();
    });
  });
});
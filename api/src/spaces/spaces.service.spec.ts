import { Test, TestingModule } from '@nestjs/testing';
import { SpacesService } from './spaces.service';
import { PrismaService } from '../prisma/prisma.service';

describe('SpacesService', () => {
  let service: SpacesService;

  const mockPrismaService = {
    space: {
      findMany: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        SpacesService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<SpacesService>(SpacesService);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return all spaces ordered by name', async () => {
    const spaces = [
      { id: 1, name: 'Computer Lab' },
      { id: 2, name: 'Study Room' },
    ];

    mockPrismaService.space.findMany.mockResolvedValue(spaces);

    const result = await service.findAll();

    expect(result).toEqual(spaces);
    expect(mockPrismaService.space.findMany).toHaveBeenCalledWith({
      orderBy: {
        name: 'asc',
      },
    });
  });
});
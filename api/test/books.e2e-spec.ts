import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';
import { PrismaService } from './../src/prisma/prisma.service';

describe('Books (e2e)', () => {
  let app: INestApplication<App>;
  let prisma: PrismaService;
  let existingBook: any;
  let patronToken: string;

  const testUser = {
    name: 'Books E2E Test User',
    email: `books-e2e-${Date.now()}@example.com`,
    password: 'TestPassword123',
  };

  beforeAll(async () => {
    const moduleFixture: TestingModule =
      await Test.createTestingModule({
        imports: [AppModule],
      }).compile();

    app = moduleFixture.createNestApplication();

    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        transform: true,
      }),
    );

    prisma = app.get(PrismaService);

    await app.init();

    existingBook = await prisma.book.findFirst();

    if (!existingBook) {
      throw new Error('No books found in the test database.');
    }

    await request(app.getHttpServer())
      .post('/auth/register')
      .send(testUser)
      .expect(201);

    const loginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({
        email: testUser.email,
        password: testUser.password,
      })
      .expect(201);

    patronToken = loginResponse.body.access_token;
  }, 30000);

  afterAll(async () => {
  try {
    if (prisma && app) {
      await prisma.user.deleteMany({
        where: { email: testUser.email },
      });
    }
  } finally {
    if (app) {
      await app.close();
    }
  }
}, 30000);
  it('should retrieve all books', async () => {
    const response = await request(app.getHttpServer())
      .get('/books')
      .expect(200);

    expect(response.body.data).toBeInstanceOf(Array);
    expect(response.body.total).toBeGreaterThan(0);
    expect(response.body.page).toBe(1);
    expect(response.body.limit).toBe(10);
  });

  it('should support pagination', async () => {
    const response = await request(app.getHttpServer())
      .get('/books?page=1&limit=1')
      .expect(200);

    expect(response.body.data).toHaveLength(1);
    expect(response.body.page).toBe(1);
    expect(response.body.limit).toBe(1);
    expect(response.body.totalPages).toBeGreaterThan(0);
  });

  it('should search books by title', async () => {
    const response = await request(app.getHttpServer())
      .get(`/books?search=${encodeURIComponent(existingBook.title)}`)
      .expect(200);

    expect(response.body.data.length).toBeGreaterThan(0);

    expect(
      response.body.data.some(
        (book: any) => book.id === existingBook.id,
      ),
    ).toBe(true);
  });

  it('should filter books by genre', async () => {
    const response = await request(app.getHttpServer())
      .get(`/books?genreId=${existingBook.genreId}`)
      .expect(200);

    expect(response.body.data.length).toBeGreaterThan(0);

    response.body.data.forEach((book: any) => {
      expect(book.genreId).toBe(existingBook.genreId);
    });
  });

  it('should retrieve one book by ID', async () => {
    const response = await request(app.getHttpServer())
      .get(`/books/${existingBook.id}`)
      .expect(200);

    expect(response.body.id).toBe(existingBook.id);
    expect(response.body.title).toBe(existingBook.title);
  });

  it('should return 404 for a book that does not exist', async () => {
    await request(app.getHttpServer())
      .get('/books/2147483647')
      .expect(404);
  });

  it('should reject book creation without authentication', async () => {
    await request(app.getHttpServer())
      .post('/books')
      .send({})
      .expect(401);
  });

  it('should reject book creation by a patron', async () => {
    await request(app.getHttpServer())
      .post('/books')
      .set('Authorization', `Bearer ${patronToken}`)
      .send({})
      .expect(403);
  });
});
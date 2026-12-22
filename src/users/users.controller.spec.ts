import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { UsersController } from './users.controller.js';
import { UsersService } from './users.service.js';

describe('UsersController', () => {
  let app: INestApplication;
  const usersService = {
    register: vi.fn().mockResolvedValue({
      id: 'user-id',
      name: 'Taylor',
      email: 'taylor@example.com',
    }),
  };

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [{ provide: UsersService, useValue: usersService }],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('api/v1');
    app.useGlobalPipes(
      new ValidationPipe({
        transform: true,
        whitelist: true,
      }),
    );
    await app.init();
  });

  afterEach(async () => {
    await app.close();
    usersService.register.mockClear();
  });

  it('validates, transforms, and strips extra registration properties', async () => {
    await request(app.getHttpServer())
      .post('/api/v1/users/register')
      .send({
        name: ' Taylor ',
        email: ' TAYLOR@EXAMPLE.COM ',
        password: 'secure-password',
        isAdmin: true,
      })
      .expect(201);

    expect(usersService.register).toHaveBeenCalledWith({
      name: 'Taylor',
      email: 'taylor@example.com',
      password: 'secure-password',
    });
  });

  it('rejects invalid registration payloads', async () => {
    await request(app.getHttpServer())
      .post('/api/v1/users/register')
      .send({
        name: 'Taylor',
        email: 'not-an-email',
        password: 'short',
      })
      .expect(400);

    expect(usersService.register).not.toHaveBeenCalled();
  });

  it('rejects passwords that exceed the bcrypt UTF-8 byte limit', async () => {
    await request(app.getHttpServer())
      .post('/api/v1/users/register')
      .send({
        name: 'Taylor',
        email: 'taylor@example.com',
        password: '😀'.repeat(19),
      })
      .expect(400);

    expect(usersService.register).not.toHaveBeenCalled();
  });
});

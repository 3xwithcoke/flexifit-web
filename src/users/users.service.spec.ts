import { ConflictException } from '@nestjs/common';
import { compare } from 'bcryptjs';
import { Model } from 'mongoose';
import { CreateUserDto } from './dto/create-user.dto.js';
import { User } from './schemas/user.schema.js';
import { UsersService } from './users.service.js';

describe('UsersService', () => {
  let usersService: UsersService;
  let userModel: {
    exists: ReturnType<typeof vi.fn>;
    create: ReturnType<typeof vi.fn>;
  };

  beforeEach(() => {
    userModel = {
      exists: vi.fn().mockResolvedValue(null),
      create: vi.fn().mockImplementation(async (user: Partial<User>) => ({
        id: 'user-id',
        ...user,
      })),
    };
    usersService = new UsersService(userModel as unknown as Model<User>);
  });

  it('hashes the password and returns only public user fields', async () => {
    const createUserDto: CreateUserDto = {
      name: 'Taylor',
      email: 'taylor@example.com',
      password: 'secure-password',
    };

    const response = await usersService.register(createUserDto);
    const storedPassword = userModel.create.mock.calls[0][0].password;

    expect(await compare(createUserDto.password, storedPassword)).toBe(true);
    expect(response).toEqual({
      id: 'user-id',
      name: 'Taylor',
      email: 'taylor@example.com',
    });
    expect(response).not.toHaveProperty('password');
  });

  it('rejects an email that is already registered', async () => {
    userModel.exists.mockResolvedValue({ _id: 'existing-id' });

    await expect(
      usersService.register({
        name: 'Taylor',
        email: 'taylor@example.com',
        password: 'secure-password',
      }),
    ).rejects.toBeInstanceOf(ConflictException);
    expect(userModel.create).not.toHaveBeenCalled();
  });

  it('handles a duplicate email inserted concurrently', async () => {
    userModel.create.mockRejectedValue({ code: 11000 });

    await expect(
      usersService.register({
        name: 'Taylor',
        email: 'taylor@example.com',
        password: 'secure-password',
      }),
    ).rejects.toBeInstanceOf(ConflictException);
  });
});

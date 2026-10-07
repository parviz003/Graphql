import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserInput } from './dto/create-user.input';
import { UpdateUserInput } from './dto/update-user.input';
import { PrismaService } from '../db/prisma.service';

@Injectable()
export class UsersService {
  constructor(private readonly db: PrismaService) { }
  async create(createUserInput: CreateUserInput) {
    const existUser = await this.db.user.findUnique({ where: { username: createUserInput.username } })
    if (existUser) {
      throw new ConflictException('Username already exists')
    }
    const createUser = await this.db.user.create({ data: createUserInput })
    return createUser;
  }

  async findAll() {
    const users = await this.db.user.findMany()
    return users;
  }

  async findOne(id: number) {
    const getUser = await this.db.user.findUnique({ where: { id } });
    if (!getUser) {
      throw new NotFoundException('User not found');
    }
    return getUser;
  }

  async update(id: number, updateUserInput: UpdateUserInput) {
    const updatedUser = await this.db.user.update({ where: { id }, data: updateUserInput });
    return updatedUser;
  }

  async remove(id: number) {
    const deleteUser = await this.db.user.delete({ where: { id } });
    return deleteUser;
  }
}

import { ConflictException, Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import type { Database } from '../db/database.js';
import { users } from '../db/schema.js';
import type { CreateUserDto } from './dto/create-user.dto.js';

@Injectable()
export class UserService {
  constructor(
    @InjectDrizzle()
    private readonly db: Database,
  ) { }

  async create(createUserDto: CreateUserDto) {

    const [user] = await this.db
      .insert(users)
      .values(createUserDto)
      .onConflictDoNothing({ target: users.email })
      .returning();

    if (!user) {
      throw new ConflictException('User with this email already exists.');
    }

    return user;
  }

  findAll() {
    return this.db.query.users.findMany({
      with: {
        posts: true,
      },
    });
  }
}

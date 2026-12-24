import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import type { Database } from '../db/database.js';
import { posts } from '../db/schema.js';
import type { CreatePostDto } from './dto/create-post.dto.js';

@Injectable()
export class PostService {
  constructor(
    @InjectDrizzle()
    private readonly db: Database,
  ) {}

  async create(createPostDto: CreatePostDto) {
    const [post] = await this.db
      .insert(posts)
      .values(createPostDto)
      .returning();

    return post;
  }

  findAll() {
    return this.db.query.posts.findMany({
      with: {
        author: true,
      },
    });
  }
}

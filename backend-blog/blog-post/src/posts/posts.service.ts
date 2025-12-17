import { Injectable } from '@nestjs/common';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class PostsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createPostDto: CreatePostDto, userId: number) {
    const post = await this.prisma.posts.create({
      data: {
        ...createPostDto,
        published: createPostDto.published ?? true,
        authorId: userId,
      },
      select: {
        title: true,
        content: true,
        published: true,
        createdAt: true,
        updatedAt: true,
        author: {
          select: {
            name: true,
            email: true,
          },
        },
      },
    });

    return post;
  }

  async findAll() {
    return await this.prisma.posts.findMany();
  }

  async findOne(id: number) {
    const post = await this.prisma.posts.findUnique({
      where: { id },
    });
    return post;
  }

  // async update(id: number, updatePostDto: UpdatePostDto) {
  //   const post = await this.prisma.posts.update({
  //     where: { id },
  //     data: {
  //       title: updatePostDto.title,
  //       content: updatePostDto.content,
  //     },
  //   });
  //   return { message: 'Post updated successfully', post };
  // }

  async update(id: number, dto: UpdatePostDto, userId: number) {
    return this.prisma.posts.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number) {
    await this.prisma.posts.delete({
      where: { id },
    });
    return { message: 'Post deleted successfully' };
  }
}

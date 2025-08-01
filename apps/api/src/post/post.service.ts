import { Injectable, UnauthorizedException } from '@nestjs/common'
import { DEFAULT_PAGE_SIZE } from 'src/constants'
import { PrismaService } from 'src/prisma/prisma.service'
import { CreatePostInput } from './dto/create-post.input'
import { UpdatePostInput } from './dto/update-post.input'

@Injectable()
export class PostService {
  constructor (private prisma: PrismaService) {}

  async findAll ({
    skip = 0,
    take = DEFAULT_PAGE_SIZE,
  }: {
    skip?: number
    take?: number
  }) {
    return await this.prisma.post.findMany({
      skip,
      take,
    })
  }

  async count () {
    return await this.prisma.post.count()
  }

  async findOne (id: number) {
    return await this.prisma.post.findFirst({
      where: { id },
      include: {
        author: true,
        tags: true,
      },
    })
  }

  async findByUser ({
    userId,
    skip,
    take,
  }: {
    userId: number
    skip: number
    take: number
  }) {
    return await this.prisma.post.findMany({
      where: {
        author: {
          id: userId,
        },
        // authorId: userId
      },
      select: {
        id: true,
        title: true,
        content: true,
        thumbnail: true,
        published: true,
        slug: true,
        createdAt: true,
        _count: {
          select: {
            likes: true,
            comments: true,
          },
        },
      },
      take,
      skip,
    })
  }

  async userPostCount (userId: number) {
    return this.prisma.post.count({
      where: {
        authorId: userId,
      },
    })
  }

  async create ({
    createPostInput,
    authorId,
  }: {
    createPostInput: CreatePostInput
    authorId: number
  }) {
    return await this.prisma.post.create({
      data: {
        ...createPostInput,
        author: {
          connect: {
            id: authorId,
          },
        },
        tags: {
          connectOrCreate: createPostInput.tags.map(tag => ({
            where: { name: tag },
            create: { name: tag },
          })),
        },
      },
    })
  }

  async update ({
    userId,
    updatePostInput,
  }: {
    userId: number
    updatePostInput: UpdatePostInput
  }) {
    const authorIdMatched = await this.prisma.post.findUnique({
      where: {
        id: updatePostInput.postId,
        authorId: userId,
      },
    })

    if (!authorIdMatched) throw new UnauthorizedException()

    // drop the 'postId' as we won't update post id while updating a post.
    const { postId, ...data } = updatePostInput

    return await this.prisma.post.update({
      where: {
        id: updatePostInput.postId,
      },
      data: {
        ...data,
        // Since 'tags' have many-to-many relation, we've to explicitly update it's data.
        tags: {
          set: [], // remove all prev tags and set from incoming post data.
          connectOrCreate: (updatePostInput.tags ?? []).map(tag => ({
            where: { name: tag },
            create: { name: tag },
          })),
        },
      },
    })
  }

  async delete ({ postId, userId }: { postId: number; userId: any }) {
    const authorIdMatched = await this.prisma.post.findUnique({
      where: {
        id: postId,
        authorId: userId,
      },
    })

    if (!authorIdMatched) throw new UnauthorizedException()

    const result = await this.prisma.post.delete({
      where: {
        id: postId,
        authorId: userId,
      },
    })

    return !!result
  }
}

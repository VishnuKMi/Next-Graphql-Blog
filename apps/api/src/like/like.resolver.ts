import { UseGuards } from '@nestjs/common'
import { Args, Context, Int, Mutation, Query, Resolver } from '@nestjs/graphql'
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth/jwt-auth.guard'
import { Like } from './entities/like.entity'
import { LikeService } from './like.service'

@Resolver(() => Like)
export class LikeResolver {
  constructor (private readonly likeService: LikeService) {}

  @UseGuards(JwtAuthGuard)
  @Mutation(() => Boolean)
  async likePost (
    @Context() context,
    @Args('postId', { type: () => Int! }) postId: number,
  ) {
    const userId = context.req.user.id
    return await this.likeService.likePost({ userId, postId })
  }

  @UseGuards(JwtAuthGuard)
  @Mutation(() => Boolean)
  async unLikePost (
    @Context() context,
    @Args('postId', { type: () => Int! }) postId: number,
  ) {
    const userId = context.req.user.id
    return await this.likeService.unLikePost({ userId, postId })
  }

  @Query(() => Int)
  postLikesCount (@Args('postId', { type: () => Int! }) postId: number) {
    return this.likeService.getPostLikesCount(postId)
  }

  @UseGuards(JwtAuthGuard)
  @Query(() => Boolean)
  async userLikePost (
    @Context() context,
    @Args('postId', { type: () => Int! }) postId: number,
  ) {
    const userId = context.req.user.id
    return await this.likeService.userLikedPost({ userId, postId })
  }
}

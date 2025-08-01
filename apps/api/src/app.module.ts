import { Module } from '@nestjs/common'
import { AppController } from './app.controller'
import { AppService } from './app.service'
import { PrismaModule } from './prisma/prisma.module'
import { GraphQLModule } from '@nestjs/graphql'
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo'
import { join } from 'path'
import { PostModule } from './post/post.module'
import { UserModule } from './user/user.module'
import { CommentModule } from './comment/comment.module'
import { TagModule } from './tag/tag.module'
import { LikeModule } from './like/like.module'
import { AuthModule } from './auth/auth.module'
import { ConfigModule } from '@nestjs/config'

@Module({
  imports: [
    // Code First approach for GraphQL
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'src/graphql/schema.gql'),
    }),
    ConfigModule.forRoot({
      isGlobal: true,
      validate: config => {
        const requiredVars = [
          'DATABASE_URL',
          'JWT_SECRET',
          'JWT_EXPIRES_IN',
          'GOOGLE_CLIENT_ID',
          'GOOGLE_CLIENT_SECRET',
          'GOOGLE_CALLBACK_URL',
        ]

        for (const varName of requiredVars) {
          if (!config[varName]) {
            throw new Error(`Missing required environment variable: ${varName}`)
          }
        }
        return config
      },
    }),
    PrismaModule,
    PostModule,
    UserModule,
    CommentModule,
    TagModule,
    LikeModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

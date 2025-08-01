import { Field, InputType } from '@nestjs/graphql'
import { IsString, MinLength } from 'class-validator'

@InputType()
export class SignInInput {
  @Field()
  email: string

  //TODO: Add a validation for new user who tries to login with google account (they dont need a pass from our ui unlike credential login).
  @Field()
  @IsString()
  @MinLength(1)
  password: string
}

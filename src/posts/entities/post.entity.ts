import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class Post {
  @Field(() => Int)
  @Field()
  id!: number

  @Field()
  title!: string

  @Field()
  description!: string

  @Field()
  createdAt!: string

  @Field()
  updatedAt!: string
}

import { ObjectType, Field } from '@nestjs/graphql';

@ObjectType()
export class Comment {
  @Field()
  id!: number

  @Field()
  text!: string

  @Field()
  createdAt!: string

  @Field()
  updatedAt!: string
}

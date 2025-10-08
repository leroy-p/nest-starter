import { Args, Mutation, Query, Resolver } from '@nestjs/graphql'
import type { CreateUserInput, UpdateUserInput, User } from '../graphql/schema'
import { UserService } from './service'

@Resolver('User')
export class UserResolver {
  constructor(private readonly service: UserService) {}

  @Query('findManyUser')
  Users(): Promise<User[]> {
    return this.service.findMany()
  }

  @Query('findOneUser')
  User(@Args('id') id: number): Promise<User> {
    return this.service.findOne(id)
  }

  @Mutation('createUser')
  createUser(@Args('createUserInput') input: CreateUserInput) {
    return this.service.create(input)
  }

  @Mutation('updateUser')
  updateUser(@Args('updateUserInput') input: UpdateUserInput) {
    return this.service.update(input)
  }
}

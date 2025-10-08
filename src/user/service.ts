import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { CreateUserInput, UpdateUserInput } from '../graphql/schema'
import { User } from './entity'
@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private repo: Repository<User>,
  ) {}

  findMany(): Promise<User[]> {
    return this.repo.find()
  }

  findOne(id: number): Promise<User> {
    return this.repo.findOneBy({ id })
  }

  create(input: CreateUserInput): Promise<User> {
    const user = this.repo.create(input)

    return this.repo.save(user)
  }

  async update(input: UpdateUserInput): Promise<User> {
    await this.repo.update(input.id, input)

    return this.repo.findOneBy({ id: input.id })
  }

  async remove(id: number): Promise<boolean> {
    await this.repo.delete(id)

    return true
  }
}

import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

//Business Logic Layer
@Injectable()
export class UsersService {
  constructor( //NestJS automatically gives repository
    @InjectRepository(User)
    private userRepo: Repository<User>,
  ) {}

  create(user: Partial<User>) {
    return this.userRepo.save(user);
  }

  findAll() {
    return this.userRepo.find();
  }

  findOne(id: number) {
    return this.userRepo.findOneBy({ id });
  }

  update(id: number, user: Partial<User>) {
    return this.userRepo.update(id, user);
  }

  remove(id: number) {
    return this.userRepo.delete(id);
  }
}

// import { Injectable } from '@nestjs/common';

// @Injectable()
// export class UsersService {}

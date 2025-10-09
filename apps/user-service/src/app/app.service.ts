import { Inject, Injectable } from '@nestjs/common';
import { Cache } from 'cache-manager';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Repository } from 'typeorm';
import { User } from '@confedws/entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class AppService {
  constructor(
    @Inject(CACHE_MANAGER) private cache: Cache,
    @InjectRepository(User) private userRepository: Repository<User>
  ) {}

  async getUser(id: number) {
    // 1. Try Redis cache
    const cached = await this.cache.get(`user:${id}`);
    console.log('getting cached data:before ...');
    console.log(`user:${id}`);
    console.log(cached);
    if (cached) {
      console.log('data from cache ...');
      console.log(cached);
      return cached;
    }

    // 2. Fetch from DB
    //const user = { id, name: 'John Doe' }; // pretend DB lookup
    const user = await this.userRepository.findOne({
      where: { id },
      select: ['name', 'email'],
    });
    console.log('data from db ... ');
    console.log(user);
    // 3. Store in Redis cache
    await this.cache.set(`user:${id}`, user, 300);
    const cached1 = await this.cache.get(`user:${id}`);
    console.log('getting cached data:after ...');
    console.log(`user:${id}`);
    console.log(cached1);
    return user;
  }
  // async createUser(data: { userid: string; name: string; email: string }) {
  // const user = this.userRepository.create(data); // creates entity instance
  // await this.userRepository.save(user);          // inserts into DB
  // return user;                                   // return inserted record
  // }
  async createUser(data: Partial<User>) {
    try {
      const user = this.userRepository.create(data);
      const result = await this.userRepository.save(user);
      console.log('Inserted user:', result);
      return result;
    } catch (err) {
      console.error('Error inserting user:', err);
      throw err;
    }
  }
  async findByUserId(userid: string) {
    return await this.userRepository.findOne({
      where: { userid },
      select: ['id', 'userid', 'name', 'email'],
    });
  }

}

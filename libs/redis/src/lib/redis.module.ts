import { Module, Global } from '@nestjs/common';
import { CacheModule } from '@nestjs/cache-manager';
import { ConfigModule, ConfigService } from '@nestjs/config';
//import * as redisStore from 'cache-manager-ioredis-yet';
import * as redisStore from 'cache-manager-redis-store';
import redisConfig from './redis.config';

@Global()
@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, load: [redisConfig] }),
    CacheModule.registerAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        store: redisStore as any,
        host: config.get<string>('redis.host'),
        port: config.get<number>('redis.port'),
        password: config.get<string>('redis.password'),
        ttl: 300, // default cache TTL = 60s
      }),
      isGlobal: true, // 👈 makes cache available everywhere
    }),
  ],
  exports: [CacheModule],
})
export class RedisModule {}
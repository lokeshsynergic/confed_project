import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { kafkaProducer } from '@confedws/common';
import { ClientsModule } from '@nestjs/microservices';
import { DbModule } from '@confedws/db';
import { User } from '@confedws/entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RedisModule } from '@confedws/redis';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    ClientsModule.register([
      kafkaProducer('ORDERS_SERVICE', 'orders-consumer'),
    ]),
     JwtModule.register({
      secret: process.env.JWT_SECRET || 'mysecretkey',
      signOptions: { expiresIn: '1h' },
    }),
    DbModule.forService(process.env.USER_SERVICE_SCHEMA),
    TypeOrmModule.forFeature([User]),
    RedisModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

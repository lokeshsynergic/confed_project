import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { kafkaProducer } from '@confedws/common';
import { UserController } from './user.controller';
import { OrderController } from './order.controller';
import { RenderModule } from 'nest-next';
import Next from 'next';
import { PagesController } from './pages.controller';
import { join } from 'path';
import { JwtAuthGuard } from '../guards/jwt-auth.guard';
import { JwtModule } from '@nestjs/jwt';
import { APP_GUARD, Reflector } from '@nestjs/core';

@Module({
  imports: [
    //ClientsModule.register([
    //  {
    //    name: 'USER_SERVICE',
    //    transport: Transport.KAFKA,
    //    options: {
    //      client: { clientId: 'gateway', brokers: [process.env.KAFKA_BROKER ?? 'localhost:9092'] },
    //      consumer: { groupId: 'gateway-consumer' },
    //    },
    //  },
    //]),
    ClientsModule.register([
      kafkaProducer('USER_SERVICE', 'user_consumer'),
      kafkaProducer('ORDER_SERVICE', 'order_consumer'),
    ]),
    JwtModule.register({
      secret: process.env.JWT_SECRET ,
      signOptions: { expiresIn: '1h' },
    }),
  
    
  ],
  controllers: [UserController, OrderController, PagesController],
  // providers: [
  //   Reflector, // required for reading @Public() metadata
  //   {
  //     provide: APP_GUARD,
  //     useClass: JwtAuthGuard, // global JWT guard
  //   },
  // ],
})
export class AppModule {}

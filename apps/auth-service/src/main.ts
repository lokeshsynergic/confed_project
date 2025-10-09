import { NestFactory } from '@nestjs/core';
import { AppModule } from './app/app.module';
import { Transport } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.createMicroservice(AppModule, {
    transport: Transport.KAFKA,
    options: {
      client: { brokers: ['localhost:9092'], clientId: 'auth-service' },
      consumer: { groupId: 'auth-service-group' },
    },
  });

  await app.listen();
  console.log('Auth-service Kafka microservice running...');
}
bootstrap();

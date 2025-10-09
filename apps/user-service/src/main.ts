
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app/app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { kafkaConsumer } from '@confedws/common';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule, kafkaConsumer('USER_SERVICE', 'user_consumer'),
  );
  await app.listen();
  console.log('user-service listening (Kafka)');
}
bootstrap();

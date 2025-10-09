/**
 * This is not a production server yet!
 * This is only a minimal backend to get started.
 */

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app/app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { kafkaConsumer } from '@confedws/common';


async function bootstrap() {
    const app = await NestFactory.createMicroservice<MicroserviceOptions>(
        AppModule, kafkaConsumer('EMAIL_SERVICE', 'email_consumer'),
    );
    await app.listen();
    console.log('email-service listening (Kafka)');
}
bootstrap();
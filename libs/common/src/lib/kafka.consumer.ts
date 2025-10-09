import { Transport, MicroserviceOptions } from '@nestjs/microservices';

export function kafkaConsumer(clientId: string, groupId: string): MicroserviceOptions {
  return {
    transport: Transport.KAFKA,
    options: {
      client: {
        clientId,
        brokers: ['localhost:9092'],
      },
      consumer: {
        groupId,
      },
    },
  };
}
import { ClientProviderOptions, Transport } from '@nestjs/microservices';

export function kafkaProducer(clientId: string, groupId: string): ClientProviderOptions {
  return {
    name: clientId,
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
import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app/app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import Next from 'next';
import { RenderModule } from 'nest-next';


async function bootstrap() {
  // Initialize Next.js
  const next = Next({
    dev: process.env.NODE_ENV !== 'production',
    dir: './apps/web', // 👈 points to Next.js root
  });
  console.log('Next.js dev mode:', next);
  await next.prepare();

  // Create NestJS app
  const app = await NestFactory.create(AppModule);

  // Set global prefix
  const globalPrefix = 'api';
  app.setGlobalPrefix(globalPrefix);
  const port = process.env.PORT || 3000;
  // Swagger configuration
  app.enableCors();
  app.setGlobalPrefix('api');

  const config = new DocumentBuilder()
    .setTitle('API Gateway')
    .setDescription('API Gateway microservice documentation')
    .setVersion('1.0')
    .addBearerAuth() // optional: JWT authentication
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, document);
  /*
  // Register Nest-Next
  const renderer = app.get(RenderModule);
  renderer.register(next, app.getHttpAdapter().getInstance());
  */

  const handle = next.getRequestHandler();

  // Let NestJS use Next.js request handler
  app.use((req, res, next) => {
    if ((req as any).url && (req as any).url.startsWith('/api')) {
      return next(); // let NestJS handle it
    }
    return handle(req, res);
  });

  const logger = new Logger('Bootstrap');
  logger.log(
    `🚀 Application is running on: http://localhost:${port}/${globalPrefix}`
  );
  // Start the server
  //await app.listen(port);
  await app.listen(port, '0.0.0.0', () => {
    console.log('NestJS + Next.js running on http://localhost:' + port);
  });
  console.log(
    `🚀 Application is running on: http://localhost:${port}/${globalPrefix}`
  );
}

bootstrap();

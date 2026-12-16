import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({ origin: ['http://localhost:3000'] });
  app.useGlobalPipes(new ValidationPipe({ transform: true, whitelist: true }));
  const doc = SwaggerModule.createDocument(app, new DocumentBuilder().setTitle('Threadline API').setVersion('0.2.0').build());
  SwaggerModule.setup('docs', app, doc);
  await app.listen(process.env.PORT ?? 8000);
}
bootstrap();

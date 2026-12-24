import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { corsOptions } from './lib/cors';
import type { NestExpressApplication } from '@nestjs/platform-express';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.set('trust proxy', 1);
  app.enableCors(corsOptions);
  await app.listen(process.env.PORT ?? 5500, '0.0.0.0');
}

void bootstrap();

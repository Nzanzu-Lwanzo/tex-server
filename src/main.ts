import { NestFactory, NestApplication } from '@nestjs/core';
import { AppModule } from './app.module';
import { corsOptions } from './lib/cors';

async function bootstrap() {
  const app = await NestFactory.create<NestApplication>(AppModule);
  app.use('trust proxy', 1);
  app.enableCors(corsOptions);
  await app.listen(process.env.PORT ?? 5500);
}

void bootstrap();

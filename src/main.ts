import { NestFactory, NestApplication } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create<NestApplication>(AppModule, {
    cors: {
      credentials: true,
      origin: ['http://localhost:3000'],
      methods: ['GET', 'POST'],
    },
  });
  await app.listen(process.env.PORT ?? 5500);
}

void bootstrap();

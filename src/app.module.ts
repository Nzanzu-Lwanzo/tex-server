import { Module } from '@nestjs/common';
import { AppService } from './app.service';
import { RedisModule } from './services/redis/redis.module';
import { ApiModule } from './api/api.module';
import { ConfigModule } from '@nestjs/config';
import { UserModule } from './services/repositories/user/user.module';
import redisConfig from './lib/config/redis.config';
import { DeviceGuard } from './lib/guards/device.guard';
import { MessageModule } from './services/repositories/message/message.module';
import { GatewayModule } from './gateway.module';
import { ScheduleModule } from '@nestjs/schedule';
import { CronjobModule } from './services/cronjob/cronjob.module';
import { PrismaModule } from './services/prisma/prisma.module';
import { MiddlewareModule } from './services/middleware/middleware.module';
import { FirebaseModule } from './services/firebase/firebase.module';
import { FileloggerModule } from './services/filelogger/filelogger.module';
import postgresConfig from './lib/config/postgres.config';

@Module({
  imports: [
    RedisModule,
    GatewayModule,
    ApiModule,
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      load: [redisConfig, postgresConfig],
    }),
    ScheduleModule.forRoot(),
    UserModule,
    MessageModule,
    CronjobModule,
    PrismaModule,
    MiddlewareModule,
    FirebaseModule,
    FileloggerModule,
  ],
  providers: [AppService, DeviceGuard],
})
export class AppModule {}

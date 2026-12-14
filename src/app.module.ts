import { Module } from '@nestjs/common';
import { AppService } from './app.service';
import { RedisModule } from './services/redis/redis.module';
import { ApiModule } from './api/api.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { UserModule } from './services/repositories/user/user.module';
import redisConfig from './lib/config/redis.config';
import { RedisOmModule } from '@alpha018/nestjs-redisom';
import { DeviceGuard } from './lib/guards/device.guard';
import { MessageModule } from './services/repositories/message/message.module';
import { GatewayModule } from './gateway.module';
import { ScheduleModule } from '@nestjs/schedule';
import { CronjobModule } from './services/cronjob/cronjob.module';
import { PrismaModule } from './services/prisma/prisma.module';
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
    RedisOmModule.forRootAsync({
      inject: [ConfigService],
      useFactory(config: ConfigService) {
        const redisUsername = config.getOrThrow<string>('redis.username');
        const redisPassword = config.getOrThrow<string>('redis.password');
        const redisHost = config.getOrThrow<string>('redis.host');

        return {
          url: `redis://${redisUsername}:${redisPassword}@${redisHost}:6379`,
          disableOfflineQueue: true,
        };
      },
    }),
    ScheduleModule.forRoot(),
    UserModule,
    MessageModule,
    CronjobModule,
    PrismaModule,
  ],
  providers: [AppService, DeviceGuard],
})
export class AppModule {}

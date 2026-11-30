import { Module } from '@nestjs/common';
import { AppGateway } from './app.gateway';
import { AppService } from './app.service';
import { RedisModule } from './services/redis/redis.module';
import { ApiModule } from './api/api.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { UserModule } from './services/repositories/user/user.module';
import redisConfig from './lib/config/redis.config';
import { RedisOmModule } from '@alpha018/nestjs-redisom';
import { UserEntity } from './services/repositories/user/user.entity';

@Module({
  imports: [
    RedisModule,
    ApiModule,
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      load: [redisConfig],
    }),
    RedisOmModule.forRootAsync({
      inject: [ConfigService],
      useFactory(config: ConfigService) {
        const redisUsername = config.getOrThrow<string>('redis.username');
        const redisPassword = config.getOrThrow<string>('redis.password');
        const redisHost = config.getOrThrow<string>('redis.host');

        return {
          url: `redis://${redisUsername}:${redisPassword}@${redisHost}:6379`,
        };
      },
    }),
    RedisOmModule.forFeature([UserEntity]),
    UserModule,
  ],
  providers: [AppService, AppGateway],
})
export class AppModule {}

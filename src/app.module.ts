import { Module } from '@nestjs/common';
import { AppGateway } from './app.gateway';
import { AppService } from './app.service';
import { StoreModule } from './services/store/store.module';
import { ApiModule } from './api/api.module';
import { ConfigModule } from '@nestjs/config';
import { UserModule } from './services/repositories/user/user.module';
import redisConfig from './lib/config/redis.config';

@Module({
  imports: [
    StoreModule,
    ApiModule,
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      load: [redisConfig],
    }),
    UserModule,
  ],
  providers: [AppService, AppGateway],
})
export class AppModule {}

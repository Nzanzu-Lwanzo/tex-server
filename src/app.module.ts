import { Module } from '@nestjs/common';
import { AppGateway } from './app.gateway';
import { AppService } from './app.service';
import { StoreModule } from './services/store/store.module';
import { ApiModule } from './api/api.module';

@Module({
  imports: [StoreModule, ApiModule],
  providers: [AppService, AppGateway],
})
export class AppModule {}

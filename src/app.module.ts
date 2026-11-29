import { Module } from '@nestjs/common';
import { AppGateway } from './app.gateway';
import { AppService } from './app.service';
import { StoreModule } from './services/store/store.module';

@Module({
  imports: [StoreModule],
  providers: [AppService, AppGateway],
})
export class AppModule {}

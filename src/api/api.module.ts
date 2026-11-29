import { Module } from '@nestjs/common';
import { ApiService } from './api.service';
import { ApiController } from './api.controller';
import { StoreModule } from 'src/services/store/store.module';

@Module({
  controllers: [ApiController],
  providers: [ApiService],
  imports: [StoreModule],
})
export class ApiModule {}

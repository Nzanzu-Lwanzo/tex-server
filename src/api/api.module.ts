import { Module } from '@nestjs/common';
import { ApiService } from './api.service';
import { ApiController } from './api.controller';
import { UserModule } from 'src/services/repositories/user/user.module';

@Module({
  controllers: [ApiController],
  providers: [ApiService],
  imports: [UserModule],
})
export class ApiModule {}

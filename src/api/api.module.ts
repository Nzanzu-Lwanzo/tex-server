import { Module } from '@nestjs/common';
import { ApiService } from './api.service';
import { ApiController } from './api.controller';
import { UserModule } from 'src/services/repositories/user/user.module';
import { MessageModule } from 'src/services/repositories/message/message.module';
import { GatewayModule } from 'src/gateway.module';

@Module({
  controllers: [ApiController],
  providers: [ApiService],
  imports: [UserModule, MessageModule, GatewayModule],
})
export class ApiModule {}

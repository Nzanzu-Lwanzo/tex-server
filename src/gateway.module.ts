import { Module } from '@nestjs/common';
import { AppGateway } from './app.gateway';
import { UserModule } from './services/repositories/user/user.module';
import { MessageModule } from './services/repositories/message/message.module';

@Module({
  imports: [UserModule, MessageModule],
  providers: [AppGateway],
  exports: [AppGateway],
})
export class GatewayModule {}

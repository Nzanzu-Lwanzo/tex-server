import { Module } from '@nestjs/common';
import { AppGateway } from './app.gateway';
import { UserModule } from './services/repositories/user/user.module';
import { MessageModule } from './services/repositories/message/message.module';
import { RoomModule } from './services/repositories/room/room.module';

@Module({
  imports: [UserModule, MessageModule, RoomModule],
  providers: [AppGateway],
  exports: [AppGateway],
})
export class GatewayModule {}

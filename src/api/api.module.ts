import { Module } from '@nestjs/common';
import { ApiService } from './api.service';
import { ApiController } from './api.controller';
import { UserModule } from 'src/services/repositories/user/user.module';
import { MessageModule } from 'src/services/repositories/message/message.module';
import { GatewayModule } from 'src/gateway.module';
import { RoomModule } from 'src/services/repositories/room/room.module';
import { ChatModule } from './chat/chat.module';

@Module({
  controllers: [ApiController],
  providers: [ApiService],
  imports: [UserModule, MessageModule, GatewayModule, RoomModule, ChatModule],
})
export class ApiModule {}

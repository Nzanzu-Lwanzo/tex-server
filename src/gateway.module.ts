import { Module } from '@nestjs/common';
import { AppGateway } from './app.gateway';
import { UserModule } from './services/repositories/user/user.module';
import { MessageModule } from './services/repositories/message/message.module';
import { FirebaseModule } from './services/firebase/firebase.module';

@Module({
  imports: [UserModule, MessageModule, FirebaseModule],
  providers: [AppGateway],
  exports: [AppGateway],
})
export class GatewayModule {}

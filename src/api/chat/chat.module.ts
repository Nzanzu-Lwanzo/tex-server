import { Module } from '@nestjs/common';
import { ChatService } from './chat.service';
import { ChatController } from './chat.controller';
import { PrismaModule } from 'src/services/prisma/prisma.module';
import { UserModule } from 'src/services/repositories/user/user.module';
import { DeviceGuard } from 'src/lib/guards/device.guard';

@Module({
  controllers: [ChatController],
  imports: [PrismaModule, UserModule],
  providers: [ChatService, DeviceGuard],
})
export class ChatModule {}

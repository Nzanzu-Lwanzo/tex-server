import { Module } from '@nestjs/common';
import { ChatService } from './chat.service';
import { ChatController } from './chat.controller';
import { PrismaModule } from 'src/services/prisma/prisma.module';

@Module({
  controllers: [ChatController],
  imports: [PrismaModule],
  providers: [ChatService],
})
export class ChatModule {}

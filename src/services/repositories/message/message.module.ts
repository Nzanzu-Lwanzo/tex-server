import { Module } from '@nestjs/common';
import { MessageRepository } from './message.service';
import { PrismaModule } from 'src/services/prisma/prisma.module';

@Module({
  providers: [MessageRepository],
  imports: [PrismaModule],
  exports: [MessageRepository],
})
export class MessageModule {}

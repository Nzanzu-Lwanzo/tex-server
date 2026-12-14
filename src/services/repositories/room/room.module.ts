import { Module } from '@nestjs/common';
import { RoomRepository } from './room.service';
import { PrismaModule } from 'src/services/prisma/prisma.module';

@Module({
  providers: [RoomRepository],
  imports: [PrismaModule],
  exports: [RoomRepository],
})
export class RoomModule {}

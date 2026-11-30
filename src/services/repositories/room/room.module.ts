import { Module } from '@nestjs/common';
import { RoomRepository } from './room.service';
import { RedisOmModule } from '@alpha018/nestjs-redisom';
import { RoomEntity } from './room.entity';

@Module({
  providers: [RoomRepository],
  imports: [RedisOmModule.forFeature([RoomEntity])],
  exports: [RoomRepository],
})
export class RoomModule {}

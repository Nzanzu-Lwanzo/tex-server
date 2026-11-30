import { InjectRepository } from '@alpha018/nestjs-redisom';
import { Injectable } from '@nestjs/common';
import { RoomEntity } from './room.entity';
import { EntityData, Repository } from 'redis-om';

@Injectable()
export class RoomRepository {
  constructor(
    @InjectRepository(RoomEntity)
    private readonly roomRepo: Repository<RoomEntity & EntityData>,
  ) {}
}

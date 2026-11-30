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

  async create(users: string[], messages: string[], name?: string) {
    // Let the id be auto-generated
    return await this.roomRepo.save({
      name: name || 'chat room',
      users,
      messages,
      createdAt: new Date(),
    });
  }
}

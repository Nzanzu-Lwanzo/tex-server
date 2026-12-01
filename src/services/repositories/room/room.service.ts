import { InjectRepository } from '@alpha018/nestjs-redisom';
import { Injectable } from '@nestjs/common';
import { RoomEntity } from './room.entity';
import { EntityData, Repository } from 'redis-om';
import { v4 } from 'uuid';

@Injectable()
export class RoomRepository {
  constructor(
    @InjectRepository(RoomEntity)
    private readonly roomRepo: Repository<RoomEntity & EntityData>,
  ) {}

  // This supposes a room only contains 2 users (for now)
  async create({ u1, u2 }: { u1: string; u2: string }, name?: string) {
    const room = await this.roomRepo
      .search()
      .where('users')
      .contains(u1)
      .and('users')
      .contains(u2)
      .return.first();

    // Let the id be auto-generated
    return (
      room ||
      (await this.roomRepo.save({
        id: v4(),
        name: name || 'chat room',
        users: [u1, u2],
        createdAt: new Date(),
      }))
    );
  }
}

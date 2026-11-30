import { InjectRepository } from '@alpha018/nestjs-redisom';
import { Injectable } from '@nestjs/common';
import { Socket } from 'socket.io';
import { UserEntity } from './user.entity';
import { Repository, type EntityData } from 'redis-om';

@Injectable()
export class UserRepository {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepo: Repository<UserEntity & EntityData>,
  ) {}

  saveConnectedUser(socket: Socket) {
    console.log('Connected user, save in Redis >>> ', socket.id);
  }

  removeDisconnectedUser(socket: Socket) {
    console.log('Disconnected user, save in Redis >>> ', socket.id);
  }

  async getConnectedUsers() {
    return await Promise.resolve([]);
  }
}

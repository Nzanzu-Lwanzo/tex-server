import { Injectable } from '@nestjs/common';
import { Socket } from 'socket.io';
import { RedisService } from 'src/services/redis/redis.service';

@Injectable()
export class UserRepository {
  constructor(private readonly RedisService: RedisService) {}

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

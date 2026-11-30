import { Injectable } from '@nestjs/common';
import { Socket } from 'socket.io';
import { StoreService } from 'src/services/store/store.service';

@Injectable()
export class UserRepository {
  constructor(private readonly storeService: StoreService) {}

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

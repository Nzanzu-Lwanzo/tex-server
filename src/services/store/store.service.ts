import { Injectable } from '@nestjs/common';
import { Socket } from 'socket.io';

@Injectable()
export class StoreService {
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

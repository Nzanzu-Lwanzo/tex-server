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

  async create(deviceID: string, deviceName: string) {
    return await this.userRepo.save({
      id: deviceID,
      name: deviceName,
      isConnected: true,
    });
  }

  async saveConnectedUser(socket: Socket) {
    const id = socket.handshake.auth.id as string;
    const user = await this.userRepo.save(id, {
      ...this.formatUserData(socket, true),
    });

    return user;
  }

  async removeDisconnectedUser(socket: Socket) {
    const id = socket.handshake.auth.id as string;
    const user = await this.userRepo.save(id, {
      ...this.formatUserData(socket, false),
    });

    return user;
  }

  private formatUserData(socket: Socket, isConnected: boolean): UserEntity {
    const id = socket.handshake.auth.id as string;
    return {
      id,
      name: socket.handshake.auth.name as string,
      isConnected,
      lastConnected: new Date(),
      socketId: socket.id,
    };
  }

  async getConnectedUsers(deviceID: string) {
    return await this.userRepo
      .search()
      .where('isConnected')
      .is.true()
      .and('id')
      .not.equalTo(deviceID)
      .return.all();
  }

  async getConnectedSockets(deviceID: string) {
    const users = await this.getConnectedUsers(deviceID);
    const socketIds = users.map((user) => user.socketId);
    return socketIds;
  }

  async getOneUser(deviceID: string) {
    return await this.userRepo.fetch(deviceID);
  }
}

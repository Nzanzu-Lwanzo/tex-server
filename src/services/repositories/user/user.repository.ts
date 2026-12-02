import { InjectRepository } from '@alpha018/nestjs-redisom';
import { Injectable } from '@nestjs/common';
import { Socket } from 'socket.io';
import { UserEntity } from './user.entity';
import { Repository, type EntityData } from 'redis-om';
import { MessageRepository } from '../message/message.service';
import slug from 'slug';

@Injectable()
export class UserRepository {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepo: Repository<UserEntity & EntityData>,
    private readonly messageRepo: MessageRepository,
  ) {}

  async create(deviceID: string, deviceName: string) {
    const codename = slug(deviceName);
    const exists = await this.getUserByCodename(codename);
    return (
      exists ||
      (await this.userRepo.save(deviceID, {
        id: deviceID,
        name: deviceName,
        codename,
        isConnected: true,
      }))
    );
  }

  async saveConnectedUser(socket: Socket) {
    return await this.saveSocketState(socket, true);
  }

  async saveDisconnectedUser(socket: Socket) {
    return await this.saveSocketState(socket, false);
  }

  private async saveSocketState(socket: Socket, isConnected: boolean) {
    const id = socket.handshake.auth.id as string;
    if (typeof id !== 'string') return null;

    const user = await this.userRepo.fetch(id);
    if (!user.id) return null;

    return await this.userRepo.save(id, {
      ...this.formatUserData(socket, id, user.name, isConnected),
    });
  }

  private formatUserData(
    socket: Socket,
    id: string,
    name: string,
    isConnected: boolean,
  ): UserEntity {
    return {
      id,
      name,
      isConnected,
      lastConnected: new Date(),
      socketId: socket.id,
    };
  }

  async findAllUsers(deviceID: string, connected?: boolean) {
    const search = this.userRepo.search();

    if (connected === true) {
      search.where('isConnected').is.true();
    } else if (connected === false) {
      search.where('isConnected').is.false();
    }

    return await search.and('id').not.equalTo(deviceID).return.all();
  }

  async getConnectedUsers(deviceID: string) {
    return await this.findAllUsers(deviceID, true);
  }

  async getConnectedSockets(deviceID: string) {
    const users = await this.getConnectedUsers(deviceID);
    const socketIds = users.map((user) => user.socketId);
    return socketIds;
  }

  async getOneUser(deviceID: string) {
    return await this.userRepo.fetch(deviceID);
  }

  async deleteUser(deviceID: string) {
    return await Promise.all([
      this.userRepo.remove(deviceID),
      this.messageRepo.deleteAllMessagesBy(deviceID),
    ]);
  }

  private async getUserByCodename(codename: string) {
    return await this.userRepo
      .search()
      .where('codename')
      .equals(codename)
      .first();
  }
}

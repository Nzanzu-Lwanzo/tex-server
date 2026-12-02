import { InjectRepository } from '@alpha018/nestjs-redisom';
import { Injectable } from '@nestjs/common';
import { Socket } from 'socket.io';
import { UserEntity } from './user.entity';
import { Repository, type EntityData } from 'redis-om';
import { MessageRepository } from '../message/message.service';

@Injectable()
export class UserRepository {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity & EntityData>,
    private readonly messageRepository: MessageRepository,
  ) {}

  async create(deviceID: string, deviceName: string) {
    return await this.userRepository.save(deviceID, {
      id: deviceID,
      name: deviceName,
      isConnected: true,
    });
  }

  async saveConnectedUser(socket: Socket) {
    const id = socket.handshake.auth.id as string;
    const user = await this.userRepository.save(id, {
      ...this.formatUserData(socket, true),
    });

    return user;
  }

  async saveDisconnectedUser(socket: Socket) {
    const id = socket.handshake.auth.id as string;
    const user = await this.userRepository.save(id, {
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

  async findAllUsers(deviceID: string, connected?: boolean) {
    const search = this.userRepository.search();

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
    return await this.userRepository.fetch(deviceID);
  }

  async deleteUser(deviceID: string) {
    return await Promise.all([
      this.userRepository.remove(deviceID),
      this.messageRepository.deleteAllMessagesBy(deviceID),
    ]);
  }
}

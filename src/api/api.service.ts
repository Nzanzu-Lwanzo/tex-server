import { Injectable } from '@nestjs/common';
import { MessageRepository } from 'src/services/repositories/message/message.service';
import { UserRepository } from 'src/services/repositories/user/user.repository';
import { CreateRoomDto, RegisterDeviceDto } from './api.dtos';
import { RoomRepository } from 'src/services/repositories/room/room.service';

@Injectable()
export class ApiService {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly messageRepository: MessageRepository,
    private readonly roomRepository: RoomRepository,
  ) {}

  async createRoom(deviceID: string, dto: CreateRoomDto) {
    return await this.roomRepository.createRoom(
      { id: deviceID, public_key: dto.public_key },
      dto.ids,
    );
  }

  async findAllUsers(deviceID: string, connected?: boolean) {
    return await this.userRepository.findAllUsers(deviceID, connected);
  }

  async findAllUserRooms(deviceID: string) {
    return await this.roomRepository.getAllUserRooms(deviceID);
  }

  async findRoomMessages(senderID: string, roomID: string) {
    return await this.messageRepository.findRoomMessages(senderID, roomID);
  }

  async findUser(deviceID: string) {
    return await this.userRepository.getOneUser(deviceID);
  }

  async registerUser(dto: RegisterDeviceDto) {
    return await this.userRepository.create(dto.id, dto.name);
  }

  async unregisterAccount(deviceID: string) {
    return await this.userRepository.deleteUser(deviceID);
  }
}

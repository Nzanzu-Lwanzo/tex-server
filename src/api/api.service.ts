import { Injectable } from '@nestjs/common';
import { MessageRepository } from 'src/services/repositories/message/message.service';
import { UserRepository } from 'src/services/repositories/user/user.repository';
import { RegisterDeviceDto } from './api.dtos';

@Injectable()
export class ApiService {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly messageRepository: MessageRepository,
  ) {}

  async findAllUsers(deviceID: string, connected?: boolean) {
    return await this.userRepository.findAllUsers(deviceID, connected);
  }

  async findMessages(senderID: string, sendeeID: string) {
    return await this.messageRepository.findMessages(senderID, sendeeID);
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

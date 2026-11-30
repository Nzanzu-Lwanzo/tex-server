import { Injectable } from '@nestjs/common';
import { UserRepository } from 'src/services/repositories/user/user.repository';

@Injectable()
export class ApiService {
  constructor(private readonly userRepository: UserRepository) {}

  async findAllConnectedUsers(deviceID: string) {
    return await this.userRepository.getConnectedUsers(deviceID);
  }
}

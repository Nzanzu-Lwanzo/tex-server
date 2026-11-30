import {
  WebSocketGateway,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { corsOptions } from './lib/cors';
import { Socket } from 'socket.io';
import { UserRepository } from './services/repositories/user/user.repository';

@WebSocketGateway({
  cors: corsOptions,
})
export class AppGateway implements OnGatewayConnection, OnGatewayDisconnect {
  constructor(private readonly userRepository: UserRepository) {}

  async handleConnection(client: Socket) {
    await this.userRepository.saveConnectedUser(client);
  }

  async handleDisconnect(client: Socket) {
    await this.userRepository.removeDisconnectedUser(client);
  }
}

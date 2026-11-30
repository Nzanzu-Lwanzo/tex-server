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

  handleConnection(client: Socket) {
    this.userRepository.saveConnectedUser(client);
  }

  handleDisconnect(client: Socket) {
    this.userRepository.removeDisconnectedUser(client);
  }
}

import {
  WebSocketGateway,
  OnGatewayConnection,
  OnGatewayDisconnect,
  WebSocketServer,
} from '@nestjs/websockets';
import { corsOptions } from './lib/cors';
import { Server, Socket } from 'socket.io';
import { UserRepository } from './services/repositories/user/user.repository';

@WebSocketGateway({
  cors: corsOptions,
})
export class AppGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  private readonly server: Server;
  constructor(private readonly userRepository: UserRepository) {}

  async handleConnection(client: Socket) {
    const user = await this.userRepository.saveConnectedUser(client);
    client.broadcast.emit('useronline', user);
  }

  async handleDisconnect(client: Socket) {
    const user = await this.userRepository.removeDisconnectedUser(client);
    client.broadcast.emit('useroffline', user);
  }
}

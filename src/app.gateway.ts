import {
  WebSocketGateway,
  OnGatewayConnection,
  OnGatewayDisconnect,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  WsException,
} from '@nestjs/websockets';
import { corsOptions } from './lib/cors';
import { Server, Socket } from 'socket.io';
import { UserRepository } from './services/repositories/user/user.repository';
import type { IReceivedMessage } from './lib/@types';
import { RoomRepository } from './services/repositories/room/room.service';

@WebSocketGateway({
  cors: corsOptions,
})
export class AppGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  private readonly server: Server;
  constructor(
    private readonly userRepository: UserRepository,
    private readonly roomRepository: RoomRepository,
  ) {}

  async handleConnection(client: Socket) {
    const user = await this.userRepository.saveConnectedUser(client);
    client.broadcast.emit('useronline', user);
  }

  async handleDisconnect(client: Socket) {
    const user = await this.userRepository.removeDisconnectedUser(client);
    client.broadcast.emit('useroffline', user);
  }

  @SubscribeMessage('message')
  async receiveMessage(
    @MessageBody() data: IReceivedMessage,
    @ConnectedSocket() client: Socket,
  ) {
    if (!data.sendee && !data.roomID) {
      throw new WsException('Incomplete or invalid payload.');
    }

    // Get users auth info
    const id = client.handshake.auth.id as string;
    if (!id) throw new WsException('Invalid authentication state.');

    // If no exists, create one
    if (!data.roomID) {
      await this.roomRepository.create([data.sendee!.id], []);
    }
  }
}

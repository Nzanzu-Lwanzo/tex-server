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
import { MessageRepository } from './services/repositories/message/message.service';
import { RoomRepository } from './services/repositories/room/room.service';

@WebSocketGateway({
  cors: corsOptions,
})
export class AppGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  private readonly server: Server;
  constructor(
    private readonly userRepository: UserRepository,
    private readonly messageRepository: MessageRepository,
    private readonly roomRepository: RoomRepository,
  ) {}

  async handleConnection(client: Socket) {
    const user = await this.userRepository.saveConnectedUser(client);
    if (!user) return client.disconnect(true);
    client.broadcast.emit('useronline', user);
  }

  async handleDisconnect(client: Socket) {
    const user = await this.userRepository.saveDisconnectedUser(client);
    if (!user) return;
    client.broadcast.emit('useroffline', user);
  }

  @SubscribeMessage('message')
  async receiveMessage(
    @MessageBody() data: IReceivedMessage,
    @ConnectedSocket() client: Socket,
  ) {
    const id = client.handshake.auth.id as string;
    if (!id) throw new WsException('Invalid authentication state.');

    const message = await this.messageRepository.create(
      { id: data.id, text: data.text },
      id,
      data.roomID,
    );

    if (!message) throw new WsException('Failed saving, resend.');

    const users = await this.roomRepository.getAllSocketsInRoom(data.roomID);

    this.server.to(users).emit('message', message);
  }

  handleDeviceDeleted(deviceID: string) {
    this.server?.emit('userleft', { deviceID });
  }
}

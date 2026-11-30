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
import { MessageRepository } from './services/repositories/message/message.service';

@WebSocketGateway({
  cors: corsOptions,
})
export class AppGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  private readonly server: Server;
  constructor(
    private readonly userRepository: UserRepository,
    private readonly roomRepository: RoomRepository,
    private readonly messageRepository: MessageRepository,
  ) {}

  async handleConnection(client: Socket) {
    const user = await this.userRepository.saveConnectedUser(client);
    client.broadcast.emit('useronline', user);
  }

  async handleDisconnect(client: Socket) {
    const user = await this.userRepository.removeDisconnectedUser(client);
    client.broadcast.emit('useroffline', user);
  }

  @SubscribeMessage('newmessage')
  async receiveMessage(
    @MessageBody() data: IReceivedMessage,
    @ConnectedSocket() client: Socket,
  ) {
    // Get users auth info
    const id = client.handshake.auth.id as string;
    if (!id) throw new WsException('Invalid authentication state.');

    // If no exists, create one
    let roomID = data.roomID;
    if (!data.roomID) {
      const room = await this.roomRepository.create({
        u1: id,
        u2: data.sendee.id,
      });
      if (!room.id) throw new WsException('Stray message.');
      roomID = room.id;
    }

    if (!roomID) throw new WsException('Might stray message.');

    // Save the message
    const message = await this.messageRepository.create(data.text, id, roomID);
    if (!message.id) throw new WsException('Failed at saving, resend.');

    // Emit before saving to the room
    client.to(data.sendee?.socketId).emit('new-message', {
      ...message,
      roomID,
    });
  }
}

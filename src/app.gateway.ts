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
import { FirebaseMessaging } from './services/firebase/messaging.service';

@WebSocketGateway({
  cors: corsOptions,
})
export class AppGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  private readonly server: Server;
  constructor(
    private readonly userRepository: UserRepository,
    private readonly messageRepository: MessageRepository,
    private readonly firebaseMessagingService: FirebaseMessaging,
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
    const deviceID = client.handshake.auth.id as string;
    if (!deviceID) throw new WsException('Invalid authentication state.');

    const message = await this.messageRepository.create({
      id: data.id,
      text: data.text,
      chatID: data.chatID,
      profileID: data.profileID,
    });

    if (!message) throw new WsException('Failed saving, resend.');

    this.server.to(data.socketID).emit('message', message);

    // Send Push notifications
    const sendee = await this.userRepository.getOneUser(data.sendeeID);
    if (sendee) {
      await this.firebaseMessagingService.pusNotification(
        sendee.subscriptions,
        {
          id: message.id,
          text: message.text,
          chatID: message.chatID,
          createdAt: message.createdAt.toString(),
          user: {
            id: message.sender.user.id,
            name: message.sender.user.name,
            socketID: message.sender.user.socketId,
          },
        },
      );
    }
  }

  handleDeviceDeleted(deviceID: string) {
    this.server?.emit('userleft', { deviceID });
  }
}

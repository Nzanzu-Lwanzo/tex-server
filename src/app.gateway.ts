import {
  WebSocketGateway,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { corsOptions } from './lib/cors';
import { Socket } from 'socket.io';
import { StoreService } from './services/store/store.service';

@WebSocketGateway({
  cors: corsOptions,
})
export class AppGateway implements OnGatewayConnection, OnGatewayDisconnect {
  constructor(private readonly storeService: StoreService) {}

  handleConnection(client: Socket) {
    this.storeService.saveConnectedUser(client);
  }

  handleDisconnect(client: Socket) {
    this.storeService.removeDisconnectedUser(client);
  }
}

import { AppService } from './app.service';
import {
  WebSocketGateway,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { corsOptions } from './lib/cors';
import { Socket } from 'socket.io';

@WebSocketGateway({
  cors: corsOptions,
})
export class AppGateway implements OnGatewayConnection, OnGatewayDisconnect {
  constructor(private readonly appService: AppService) {}

  handleConnection(client: Socket) {
    console.log('Connected', client.id);
  }

  handleDisconnect(client: Socket) {
    console.log('Disconnected', client.id);
  }
}

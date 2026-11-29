import {
  Injectable,
  OnModuleInit,
  OnModuleDestroy,
  Logger,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient, RedisClientType } from 'redis';
import { Socket } from 'socket.io';

@Injectable()
export class StoreService implements OnModuleInit, OnModuleDestroy {
  private client: RedisClientType | undefined;
  private readonly logger = new Logger();

  constructor(private readonly config: ConfigService) {}

  // ***************** Hooks

  async onModuleInit() {
    const redisUsername = this.config.getOrThrow<string>('redis.username');
    const redisPassword = this.config.getOrThrow<string>('redis.password');
    const redisHost = this.config.getOrThrow<string>('redis.host');

    const client = await createClient({
      url: `redis://${redisUsername}:${redisPassword}@${redisHost}:6379`,
    }).connect();

    if (client.isReady && client.isOpen) {
      this.logger.log('Redis is ready', StoreService.name);
      this.client = client;
    }
  }

  onModuleDestroy() {
    this.client?.destroy();
  }

  // *************************

  saveConnectedUser(socket: Socket) {
    console.log('Connected user, save in Redis >>> ', socket.id);
  }

  removeDisconnectedUser(socket: Socket) {
    console.log('Disconnected user, save in Redis >>> ', socket.id);
  }

  async getConnectedUsers() {
    return await Promise.resolve([]);
  }
}

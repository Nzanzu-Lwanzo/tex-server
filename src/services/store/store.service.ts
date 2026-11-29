import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient, RedisClientType } from 'redis';
import { Socket } from 'socket.io';

@Injectable()
export class StoreService implements OnModuleInit, OnModuleDestroy {
  private client: RedisClientType | undefined;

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
      console.log('Redis is ready !');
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

import {
  Injectable,
  OnModuleInit,
  OnModuleDestroy,
  Logger,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient, RedisClientType } from 'redis';

@Injectable()
export class RedisService implements OnModuleInit, OnModuleDestroy {
  private client: RedisClientType | undefined;
  private readonly logger = new Logger();

  constructor(private readonly config: ConfigService) {}

  async onModuleInit() {
    const redisUsername = this.config.getOrThrow<string>('redis.username');
    const redisPassword = this.config.getOrThrow<string>('redis.password');
    const redisHost = this.config.getOrThrow<string>('redis.host');

    let client: RedisClientType | undefined = undefined;

    try {
      client = await createClient({
        url: `redis://${redisUsername}:${redisPassword}@${redisHost}:6379`,
        disableOfflineQueue: true,
      }).connect();
    } catch {
      this.logger.error('Failed to create Redis client', RedisService.name);
    }

    if (client?.isReady && client?.isOpen) {
      this.logger.log('Redis is ready', RedisService.name);
      this.client = client;
    }
  }

  onModuleDestroy() {
    this.client?.destroy();
  }
}

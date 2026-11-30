import { Module } from '@nestjs/common';
import { UserRepository } from './user.repository';
import { RedisModule } from 'src/services/redis/redis.module';

@Module({
  providers: [UserRepository],
  imports: [RedisModule],
  exports: [UserRepository],
})
export class UserModule {}

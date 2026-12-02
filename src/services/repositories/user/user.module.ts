import { Module } from '@nestjs/common';
import { RedisOmModule } from '@alpha018/nestjs-redisom';
import { UserRepository } from './user.repository';
import { RedisModule } from 'src/services/redis/redis.module';
import { UserEntity } from './user.entity';
import { MessageModule } from '../message/message.module';

@Module({
  providers: [UserRepository],
  imports: [RedisModule, MessageModule, RedisOmModule.forFeature([UserEntity])],
  exports: [UserRepository],
})
export class UserModule {}

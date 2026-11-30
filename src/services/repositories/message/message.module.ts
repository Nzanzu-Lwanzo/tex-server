import { Module } from '@nestjs/common';
import { MessageRepository } from './message.service';
import { RedisOmModule } from '@alpha018/nestjs-redisom';
import { MessageEntity } from './message.entity';

@Module({
  providers: [MessageRepository],
  imports: [RedisOmModule.forFeature([MessageEntity])],
  exports: [MessageRepository],
})
export class MessageModule {}

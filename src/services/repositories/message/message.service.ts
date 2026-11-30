import { InjectRepository } from '@alpha018/nestjs-redisom';
import { Injectable } from '@nestjs/common';
import { MessageEntity } from './message.entity';
import { EntityData, Repository } from 'redis-om';

@Injectable()
export class MessageRepository {
  constructor(
    @InjectRepository(MessageEntity)
    private readonly messageRepo: Repository<MessageEntity & EntityData>,
  ) {}
}

import { InjectRepository } from '@alpha018/nestjs-redisom';
import { Injectable } from '@nestjs/common';
import { MessageEntity } from './message.entity';
import { EntityData, Repository } from 'redis-om';
import { v4 } from 'uuid';

@Injectable()
export class MessageRepository {
  constructor(
    @InjectRepository(MessageEntity)
    private readonly messageRepo: Repository<MessageEntity & EntityData>,
  ) {}

  async create(text: string, senderID: string, roomID: string) {
    // Let the id be auto-generated
    return await this.messageRepo.save({
      id: v4(),
      text,
      senderID,
      createdAt: new Date(),
      roomID,
    });
  }

  async findAll(sendeeID: string, senderID: string) {
    return await this.messageRepo
      .search()
      .where('users')
      .contains(sendeeID)
      .and('users')
      .contains(senderID)
      .sortBy('createdAt', 'DESC')
      .return.all();
  }
}

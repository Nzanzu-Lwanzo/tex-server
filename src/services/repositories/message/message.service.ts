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

  async create(text: string, senderID: string, sendeeID: string) {
    // Let the id be auto-generated
    return await this.messageRepo.save({
      id: v4(),
      text,
      sendeeID,
      senderID,
      createdAt: new Date(),
    });
  }

  async findAll(u1: string, u2: string) {
    return await this.messageRepo
      .search()
      .where((search) =>
        search.where('senderID').equalTo(u1).and('sendeeID').equalTo(u2),
      )
      .or((search) =>
        search.where('senderID').equalTo(u2).and('sendeeID').equalTo(u1),
      )
      .sortBy('createdAt', 'DESC')
      .return.all();
  }
}

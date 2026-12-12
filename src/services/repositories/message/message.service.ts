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

  async create(
    // The id is client-side generated for optimistic update purposes
    { text, id }: { text: string; id: string },
    senderID: string,
    sendeeID: string,
  ) {
    // Let the id be auto-generated
    return await this.messageRepo.save(id, {
      id,
      text,
      sendeeID,
      senderID,
      createdAt: new Date(),
    });
  }

  async findAllMessagesBetween(u1: string, u2: string) {
    return await this.messageRepo
      .search()
      .where((search) =>
        search.where('senderID').equalTo(u1).and('sendeeID').equalTo(u2),
      )
      .or((search) =>
        search.where('senderID').equalTo(u2).and('sendeeID').equalTo(u1),
      )
      .sortBy('createdAt', 'ASC')
      .return.all();
  }

  async findAll() {
    return await this.messageRepo.search().return.all();
  }

  async deleteAllMessagesBy(userID: string) {
    const ids = await this.messageRepo
      .search()
      .where('senderID')
      .equalTo(userID)
      .allIds();

    return await this.messageRepo.remove(ids);
  }

  async deleteAllMessagesWithIds(ids: string[]) {
    return await this.messageRepo.remove(ids);
  }
}

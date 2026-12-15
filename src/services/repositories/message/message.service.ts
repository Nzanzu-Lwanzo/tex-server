import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/services/prisma/prisma.service';

@Injectable()
export class MessageRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create({
    id,
    text,
    chatID,
    deviceID,
  }: {
    id: string;
    text: string;
    chatID: string;
    deviceID: string;
  }) {
    return await this.prisma.message.create({
      data: {
        id,
        text,
        chatID,
        senderID: deviceID,
      },
    });
  }

  async deleteAllMessagesBy(senderID: string) {
    return await this.prisma.message.deleteMany({
      where: {
        senderID,
      },
    });
  }

  async deleteAllMessagesWithIds(ids: string[]) {
    return await this.prisma.message.deleteMany({
      where: {
        id: { in: ids },
      },
    });
  }
}

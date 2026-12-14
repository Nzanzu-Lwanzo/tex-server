import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/services/prisma/prisma.service';

@Injectable()
export class MessageRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(
    // The id is client-side generated for optimistic update purposes
    { text, id }: { text: string; id: string },
    senderID: string,
    sendeeID: string,
  ) {
    return await this.prisma.message.create({
      data: {
        id,
        text,
        senderID,
        sendeeID,
      },
    });
  }

  async findMessages(senderID: string, sendeeID: string) {
    return await this.prisma.message.findMany({
      where: {
        senderID,
        sendeeID,
      },
      include: {
        sender: true,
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

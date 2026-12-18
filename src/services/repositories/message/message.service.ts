import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/services/prisma/prisma.service';

@Injectable()
export class MessageRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create({
    id,
    text,
    chatID,
    profileID,
  }: {
    id: string;
    text: string;
    chatID: string;
    profileID: string;
  }) {
    return await this.prisma.message.create({
      data: {
        id,
        text,
        chatID,
        senderID: profileID,
      },
      include: {
        sender: {
          select: {
            pubKey: true,
            user: true,
          },
        },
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

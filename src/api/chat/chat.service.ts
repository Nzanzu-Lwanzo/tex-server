import { Injectable } from '@nestjs/common';
import { CreateChatDto } from './dto/create-chat.dto';
import { PrismaService } from 'src/services/prisma/prisma.service';
import { selectChat } from './chat.select';

@Injectable()
export class ChatService {
  constructor(private readonly prisma: PrismaService) {}

  async create(deviceID: string, dto: CreateChatDto) {
    return await this.prisma.chat.create({
      data: {
        profiles: {
          createMany: {
            data: [
              { userID: deviceID, pubKey: dto.pubKey },
              ...dto.ids.map((userID) => ({ userID })),
            ],
          },
        },
      },
      select: selectChat,
    });
  }

  async findAll(deviceID: string) {
    return await this.prisma.chat.findMany({
      where: {
        profiles: {
          some: {
            id: deviceID,
          },
        },
      },
      select: selectChat,
    });
  }

  async findAllMessages(id: string) {
    return await this.prisma.chat.findUnique({
      where: { id },
      select: {
        messages: {
          select: {
            id: true,
            text: true,
            sender: {
              select: {
                pubKey: true,
                user: true,
              },
            },
            createdAt: true,
          },
        },
      },
    });
  }

  async findOne(id: string, deviceID: string) {
    return await this.prisma.chat.findUnique({
      where: {
        id,
        profiles: {
          some: {
            id: deviceID,
          },
        },
      },
      select: selectChat,
    });
  }

  async remove(id: string, deviceID: string) {
    return await this.prisma.chat.delete({
      where: {
        id,
        profiles: {
          some: {
            id: deviceID,
          },
        },
      },
    });
  }
}

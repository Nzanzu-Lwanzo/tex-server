import { Injectable } from '@nestjs/common';
import { CreateChatDto } from './dto/create-chat.dto';
import { PrismaService } from 'src/services/prisma/prisma.service';
import { selectChat } from './chat.select';
import { StoreChatKeyDto, UpdateChatDto } from './dto/update-chat.dto';

@Injectable()
export class ChatService {
  constructor(private readonly prisma: PrismaService) {}

  async create(deviceID: string, dto: CreateChatDto) {
    const foundChat = await this.prisma.chat.findFirst({
      where: {
        profiles: {
          some: {
            userID: deviceID,
          },
        },
        AND: {
          profiles: {
            some: {
              userID: {
                in: dto.ids,
              },
            },
          },
        },
      },
      select: selectChat,
    });

    // Do not create a chat between two users if one exists already
    return (
      foundChat ||
      (async () => {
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
      })()
    );
  }

  async findAll(deviceID: string) {
    return await this.prisma.chat.findMany({
      where: {
        profiles: {
          some: {
            userID: deviceID,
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
            userID: deviceID,
          },
        },
      },
      select: selectChat,
    });
  }

  async joinChat(
    ids: { chatID: string; profileID: string },
    deviceID: string,
    dto: UpdateChatDto,
  ) {
    const { chatID, profileID } = ids;
    return await this.prisma.chat.update({
      where: {
        id: chatID,
        profiles: {
          some: { id: profileID, userID: deviceID },
        },
      },
      data: {
        profiles: {
          update: {
            data: {
              pubKey: dto.pubKey,
              userID: deviceID,
            },
            where: {
              id: profileID,
            },
          },
        },
      },
      select: selectChat,
    });
  }

  async saveKey(id: string, deviceID: string, dto: StoreChatKeyDto) {
    return await this.prisma.chat.update({
      where: { id },
      data: {
        key: dto.key,
        keyAuthorID: deviceID,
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

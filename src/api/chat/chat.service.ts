import { Injectable } from '@nestjs/common';
import { CreateChatDto } from './dto/create-chat.dto';
import { PrismaService } from 'src/services/prisma/prisma.service';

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
      select: {
        id: true,
        profiles: {
          select: {
            id: true,
            pubKey: true,
            user: true,
            createdAt: true,
          },
        },
        createdAt: true,
      },
    });
  }

  findAll() {
    return `This action returns all chat`;
  }

  findOne(id: number) {
    return `This action returns a #${id} chat`;
  }

  remove(id: number) {
    return `This action removes a #${id} chat`;
  }
}

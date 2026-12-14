import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/services/prisma/prisma.service';

@Injectable()
export class RoomRepository {
  constructor(private readonly prisma: PrismaService) {}

  async getAllSocketsInRoom(roomID: string) {
    const users = await this.prisma.user.findMany({
      where: {
        rooms: {
          some: {
            id: roomID,
          },
        },
        isConnected: true,
        socketId: { not: null },
      },
      select: {
        socketId: true,
      },
    });

    return users.flatMap((value) => value.socketId as string);
  }

  async getAllUserRooms(userID: string) {
    return await this.prisma.room.findMany({
      where: {
        users: {
          some: {
            id: userID,
          },
        },
      },
      include: {
        users: true,
      },
    });
  }
}

import { Injectable } from '@nestjs/common';
import { Socket } from 'socket.io';
import { MessageRepository } from '../message/message.service';
import slug from 'slug';
import { PrismaService } from 'src/services/prisma/prisma.service';

@Injectable()
export class UserRepository {
  constructor(
    private readonly prisma: PrismaService,
    private readonly messageRepo: MessageRepository,
  ) {}

  async create(deviceID: string, deviceName: string) {
    return await this.prisma.user.create({
      data: { id: deviceID, name: slug(deviceName) },
    });
  }

  async saveConnectedUser(socket: Socket) {
    return await this.saveSocketState(socket, true);
  }

  async saveDisconnectedUser(socket: Socket) {
    return await this.saveSocketState(socket, false);
  }

  private async saveSocketState(socket: Socket, isConnected: boolean) {
    const id = socket.handshake.auth.id as string;
    if (typeof id !== 'string') return null;
    try {
      return await this.prisma.user.update({
        where: { id },
        data: {
          isConnected,
          lastConnected: isConnected ? new Date() : undefined,
          socketId: socket.id,
        },
        include: {
          // Select profiles that belong to chat of this user
          profiles: {
            where: {
              chat: {
                profiles: {
                  some: {
                    userID: id,
                  },
                },
              },
            },
            select: {
              id: true,
              chat: {
                select: {
                  profiles: {
                    select: {
                      userID: true,
                    },
                  },
                },
              },
              createdAt: true,
            },
          },
        },
      });
    } catch {
      return null;
    }
  }

  async findAllUsers(deviceID: string, connected?: boolean) {
    return await this.prisma.user.findMany({
      where: {
        id: { not: deviceID },
        isConnected: typeof connected === 'undefined' ? undefined : connected,
        profiles: {
          none: {
            chat: {
              profiles: {
                some: { userID: deviceID },
              },
            },
          },
        },
      },
    });
  }

  async getConnectedUsers(deviceID: string) {
    return await this.findAllUsers(deviceID, true);
  }

  async getConnectedSockets(deviceID: string) {
    const users = await this.prisma.user.findMany({
      where: {
        id: { not: deviceID },
        isConnected: true,
        socketId: { not: null },
      },
      select: { socketId: true },
    });

    return users.flatMap((value) => value.socketId as string);
  }

  async getOneUser(deviceID: string) {
    return await this.prisma.user.findUnique({ where: { id: deviceID } });
  }

  // Delete user and their messages
  async deleteUser(deviceID: string) {
    return await Promise.all([
      this.prisma.user.delete({ where: { id: deviceID } }),
    ]);
  }
}

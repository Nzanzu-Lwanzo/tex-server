import { Injectable } from '@nestjs/common';
import { CreateNotificationDto } from './dto/create-notification.dto';
import { PrismaService } from 'src/services/prisma/prisma.service';

@Injectable()
export class NotificationService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateNotificationDto, deviceID: string) {
    return await this.prisma.user.update({
      where: { id: deviceID },
      data: {
        subscriptions: {
          push: dto.id,
        },
      },
      omit: {
        subscriptions: true,
      },
    });
  }
}

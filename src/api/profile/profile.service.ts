import { Injectable } from '@nestjs/common';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { PrismaService } from 'src/services/prisma/prisma.service';

@Injectable()
export class ProfileService {
  constructor(private readonly prisma: PrismaService) {}

  async findOne(id: string, deviceID: string) {
    return await this.prisma.profile.findUnique({
      where: {
        id,
        chat: {
          profiles: {
            some: {
              userID: deviceID,
            },
          },
        },
      },
      include: {
        user: true,
      },
    });
  }

  async update(id: string, deviceID: string, dto: UpdateProfileDto) {
    return await this.prisma.profile.update({
      where: {
        id,
        userID: deviceID,
      },
      data: {
        pubKey: dto.pubKey,
      },
    });
  }
}

import { Injectable } from '@nestjs/common';
import { CreateNotificationDto } from './dto/create-notification.dto';

@Injectable()
export class NotificationService {
  create(dto: CreateNotificationDto) {
    return dto;
  }

  remove(id: number) {
    return `This action removes a #${id} notification`;
  }
}

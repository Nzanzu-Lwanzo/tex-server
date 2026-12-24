import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { NotificationService } from './notification.service';
import { CreateNotificationDto } from './dto/create-notification.dto';
import { DeviceGuard } from 'src/lib/guards/device.guard';
import { RawHeaders } from 'src/lib/decorators/raw-headers.decorator';

@UseGuards(DeviceGuard)
@Controller('notification')
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  @Post()
  async create(
    @Body() dto: CreateNotificationDto,
    @RawHeaders('X-Device-ID') deviceID: string,
  ) {
    return await this.notificationService.create(dto, deviceID);
  }
}

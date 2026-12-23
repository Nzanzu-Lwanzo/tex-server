import { Module } from '@nestjs/common';
import { NotificationService } from './notification.service';
import { NotificationController } from './notification.controller';
import { PrismaModule } from 'src/services/prisma/prisma.module';
import { DeviceGuard } from 'src/lib/guards/device.guard';
import { UserModule } from 'src/services/repositories/user/user.module';

@Module({
  controllers: [NotificationController],
  providers: [NotificationService, DeviceGuard],
  imports: [PrismaModule, UserModule],
})
export class NotificationModule {}

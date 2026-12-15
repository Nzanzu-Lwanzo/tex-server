import { Module } from '@nestjs/common';
import { ProfileService } from './profile.service';
import { ProfileController } from './profile.controller';
import { PrismaModule } from 'src/services/prisma/prisma.module';
import { DeviceGuard } from 'src/lib/guards/device.guard';
import { UserModule } from 'src/services/repositories/user/user.module';

@Module({
  controllers: [ProfileController],
  imports: [PrismaModule, UserModule],
  providers: [ProfileService, DeviceGuard],
})
export class ProfileModule {}

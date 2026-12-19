import { Module } from '@nestjs/common';
import { CronjobService } from './cronjob.service';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  providers: [CronjobService],
  imports: [PrismaModule],
})
export class CronjobModule {}

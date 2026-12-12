import { Module } from '@nestjs/common';
import { CronjobService } from './cronjob.service';
import { MessageModule } from '../repositories/message/message.module';

@Module({
  providers: [CronjobService],
  imports: [MessageModule],
})
export class CronjobModule {}

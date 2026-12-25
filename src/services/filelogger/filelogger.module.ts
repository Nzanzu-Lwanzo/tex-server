import { Module } from '@nestjs/common';
import { FileloggerService } from './filelogger.service';

@Module({
  providers: [FileloggerService],
  exports: [FileloggerService],
})
export class FileloggerModule {}

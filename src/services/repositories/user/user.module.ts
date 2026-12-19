import { Module } from '@nestjs/common';
import { UserRepository } from './user.repository';
import { MessageModule } from '../message/message.module';
import { PrismaModule } from 'src/services/prisma/prisma.module';

@Module({
  providers: [UserRepository],
  imports: [MessageModule, PrismaModule],
  exports: [UserRepository],
})
export class UserModule {}

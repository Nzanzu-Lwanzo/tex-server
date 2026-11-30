import { Module } from '@nestjs/common';
import { UserRepository } from './user.repository';
import { StoreModule } from 'src/services/store/store.module';

@Module({
  providers: [UserRepository],
  imports: [StoreModule],
  exports: [UserRepository],
})
export class UserModule {}

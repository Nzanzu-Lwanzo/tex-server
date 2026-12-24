import { Module } from '@nestjs/common';
import { FirebaseService } from './firebase.service';
import { FirebaseMessaging } from './messaging.service';

@Module({
  providers: [FirebaseService, FirebaseMessaging],
  exports: [FirebaseMessaging],
})
export class FirebaseModule {}

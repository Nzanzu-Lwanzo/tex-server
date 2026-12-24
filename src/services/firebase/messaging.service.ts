import { Injectable } from '@nestjs/common';
import { FirebaseService } from './firebase.service';
import { getMessaging } from 'firebase-admin/messaging';
import { IPushNotificationParam } from './@types';

@Injectable()
export class FirebaseMessaging extends FirebaseService {
  async pusNotification(fids: string[], message: IPushNotificationParam) {
    return await Promise.all(
      fids.map((fid) => {
        return this.send(message, fid);
      }),
    );
  }

  private async send(message: IPushNotificationParam, fid: string) {
    return getMessaging(this.app).send({
      fid,
      notification: {
        title: message.user.name,
        body: JSON.stringify(message),
      },
      topic: message.chatID,
    });
  }
}

import { Injectable } from '@nestjs/common';
import { FirebaseService } from './firebase.service';
import { getMessaging } from 'firebase-admin/messaging';
import { IPushNotificationParam } from './@types';

@Injectable()
export class FirebaseMessaging extends FirebaseService {
  async pusNotification(fids: string[], message: IPushNotificationParam) {
    return await Promise.all(
      fids.map((fid) => {
        return this.send(fid, message);
      }),
    );
  }

  private async send(
    fid: string,
    { chatID, senderName, text }: IPushNotificationParam,
  ) {
    return getMessaging(this.app).send({
      fid,
      notification: {
        title: senderName,
        body: JSON.stringify(text),
      },
      topic: chatID,
      data: {
        chatID,
      },
    });
  }
}

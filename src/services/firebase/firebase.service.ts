import { Injectable } from '@nestjs/common';
import {
  App,
  applicationDefault,
  getApps,
  initializeApp,
} from 'firebase-admin';

@Injectable()
export class FirebaseService {
  app: App | undefined;
  constructor() {
    if (!getApps().length) {
      this.app = initializeApp({
        credential: applicationDefault(),
      });
    }
  }
}

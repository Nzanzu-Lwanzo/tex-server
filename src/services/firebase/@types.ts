import type { JsonValue } from 'generated/prisma/runtime/client';

export type IPushNotificationParam = {
  senderName: string;
  text: JsonValue;
  chatID: string;
};

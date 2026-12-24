import type { JsonValue } from 'generated/prisma/runtime/client';

export type IPushNotificationParam = {
  id: string;
  text?: JsonValue;
  user: {
    id: string;
    name: string;
    socketID: string | null;
  };
  createdAt: string;
  chatID: string;
};

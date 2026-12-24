export type IPushNotificationParam = {
  id: string;
  text: string;
  user: {
    id: string;
    name: string;
    socketID: string;
  };
  createdAt: string;
  chatID: string;
};

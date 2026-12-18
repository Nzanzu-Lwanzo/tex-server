import { ChatSelect } from 'generated/prisma/models';

export const selectChat: ChatSelect = {
  id: true,
  profiles: {
    select: {
      id: true,
      pubKey: true,
      user: true,
      createdAt: true,
    },
  },
  createdAt: true,
  key: true,
  keyAuthorID: true,
};

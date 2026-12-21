import type { Prisma } from 'generated/prisma';

export const selectChat: Prisma.ChatSelect = {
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

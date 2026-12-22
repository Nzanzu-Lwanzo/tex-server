import type { Prisma } from '#prisma-client';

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

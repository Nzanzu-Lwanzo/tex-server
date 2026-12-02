import { CorsOptions } from '@nestjs/common/interfaces/external/cors-options.interface';

export const corsOptions: CorsOptions = {
  // TODO : In production, remove these origins
  origin: [
    'http://localhost:3000',
    'http://10.255.66.162:3000',
    'http://192.168.43.240:3000',
  ],
  credentials: true,
  methods: ['GET', 'POST'],
};

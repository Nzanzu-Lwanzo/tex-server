import { CorsOptions } from '@nestjs/common/interfaces/external/cors-options.interface';

export const corsOptions: CorsOptions = {
  origin: [
    'https://localhost:5173',
    'https://10.242.186.162:5173',
    'https://tex.olwanzo.org',
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PATCH', 'DELETE'],
};

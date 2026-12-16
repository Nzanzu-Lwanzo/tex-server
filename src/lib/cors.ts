import { CorsOptions } from '@nestjs/common/interfaces/external/cors-options.interface';

export const corsOptions: CorsOptions = {
  origin: [
    'http://localhost:5173',
    'http://10.255.66.162:5173',
    'http://192.168.43.240:5173',
    'http://10.60.205.162:5173',
    'http://10.202.233.162:5173',
    'http://10.211.194.162:5173',
    'http://10.187.103.162:5173',
    'http://172.245.168.17:5173',
  ],
  credentials: true,
  methods: ['GET', 'POST', 'DELETE'],
};

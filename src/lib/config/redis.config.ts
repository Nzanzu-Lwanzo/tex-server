import { registerAs } from '@nestjs/config';

export default registerAs('redis', () => ({
  password: process.env.REDIS_PASSWORD,
  username: process.env.REDIS_USERNAME,
  host: process.env.REDIS_HOST || 'localhost',
}));

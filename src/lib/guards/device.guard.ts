import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import type { Request } from 'express';
import { getRawHeaders } from '../helpers';
import { UserRepository } from 'src/services/repositories/user/user.repository';
import { validate } from 'uuid';

@Injectable()
export class DeviceGuard implements CanActivate {
  constructor(private readonly userRepo: UserRepository) {}

  async canActivate(context: ExecutionContext) {
    const argHost = context.switchToHttp();
    const request = argHost.getRequest<Request>();

    const deviceID = getRawHeaders(request)['X-Device-ID'];
    if (typeof deviceID !== 'string') return false;
    if (!validate(deviceID)) return false;

    const user = await this.userRepo.getOneUser(deviceID);
    if (!user) return false;

    return typeof deviceID === 'string';
  }
}

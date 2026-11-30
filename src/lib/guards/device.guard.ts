import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import type { Request } from 'express';
import { getRawHeaders } from '../helpers';

@Injectable()
export class DeviceGuard implements CanActivate {
  canActivate(context: ExecutionContext) {
    const argHost = context.switchToHttp();
    const request = argHost.getRequest<Request>();

    // TODO : Check later on if this user exists in out databasee
    const deviceID = getRawHeaders(request)['X-Device-ID'];
    return typeof deviceID === 'string';
  }
}

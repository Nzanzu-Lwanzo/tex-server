import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import type { Request } from 'express';
import { getRawHeaders } from '../helpers';

export const RawHeaders = createParamDecorator(
  (data: string, context: ExecutionContext) => {
    const argHost = context.switchToHttp();
    const request = argHost.getRequest<Request>();
    const headers = getRawHeaders(request);
    if (data) return headers[data];
    return headers;
  },
);

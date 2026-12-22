import { Injectable, Logger, NestMiddleware } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { Request, Response, NextFunction } from 'express';
import { formatLogDate } from '../../lib/dates';

@Injectable()
export class RequestMiddleware implements NestMiddleware {
  logger = new Logger(RequestMiddleware.name);

  constructor(private readonly config: ConfigService) {}

  use(req: Request, res: Response, next: NextFunction) {
    const method = req.method;
    const path = req.originalUrl;
    const status = res.statusCode;
    const protocol = req.protocol;

    this.logger.debug(
      `(${protocol}) ${method} : ${path} -> ${status} [${formatLogDate(new Date(), true)}]`,
    );
    next();
  }
}

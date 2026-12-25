import { Injectable, Logger, NestMiddleware } from '@nestjs/common';
import type { Request, Response, NextFunction } from 'express';
import { formatLogDate } from '../../lib/dates';
import { FileloggerService } from '../filelogger/filelogger.service';

@Injectable()
export class RequestMiddleware implements NestMiddleware {
  logger = new Logger(RequestMiddleware.name);

  constructor(private readonly fileLogger: FileloggerService) {
    fileLogger.registerLogFile('requests.logs');
  }

  use(req: Request, res: Response, next: NextFunction) {
    const method = req.method;
    const path = req.originalUrl;
    const status = res.statusCode;
    const hostname = req.hostname;

    const logLine = `(${hostname}) ${method} : ${path} -> ${status} [${formatLogDate(new Date(), true)}]`;

    if (process.env.ENV === 'dev') this.logger.debug(logLine);
    this.fileLogger.log(logLine + '\n');

    next();
  }
}

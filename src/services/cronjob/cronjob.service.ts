import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { formatLogDate } from 'src/lib/dates';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CronjobService {
  logger = new Logger();
  constructor(private readonly prisma: PrismaService) {}

  @Cron(CronExpression.EVERY_HOUR)
  deleteAllMessagesFromLast24Hours() {
    // TODO: Delete all the messages that have been sent 24 hours ago
    this.logger.debug(
      `>>> ${[].length} messages deleted`,
      `${CronjobService.name} : ${formatLogDate(new Date())}`,
    );
  }
}

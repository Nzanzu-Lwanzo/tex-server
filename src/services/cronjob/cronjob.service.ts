import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { MessageRepository } from '../repositories/message/message.service';
import { formatLogDate, getDateDiffToNow } from 'src/lib/dates';

@Injectable()
export class CronjobService {
  logger = new Logger();
  constructor(private readonly messageRepository: MessageRepository) {}

  @Cron(CronExpression.EVERY_HOUR)
  async deleteAllMessagesFromLast24Hours() {
    // Get all the messages that have been sent 24 hours ago
    const messages = (await this.messageRepository.findAll()).filter(
      (message) => {
        const hours = getDateDiffToNow(message.createdAt, 'hours', 'hours');
        if (!hours) return true;
        return hours >= 23;
      },
    );

    const ids = messages.map((message) => message.id);

    // Delete them
    await this.messageRepository.deleteAllMessagesWithIds(ids);
    this.logger.debug(
      `>>> ${messages.length} messages deleted`,
      `${CronjobService.name} : ${formatLogDate(new Date())}`,
    );
  }
}

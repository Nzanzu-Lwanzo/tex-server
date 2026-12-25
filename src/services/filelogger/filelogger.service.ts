import { Injectable, Logger } from '@nestjs/common';
import { appendFile, existsSync, mkdirSync } from 'fs';
import { DateTime } from 'luxon';
import path from 'path';

@Injectable()
export class FileloggerService {
  logger = new Logger();

  private rootDir = `./.logs/${this.uniqueFolderName}`;
  private filePath: string = path.join(this.rootDir, 'app.logs');
  constructor() {
    // If folder does not exist, create it
    if (!existsSync(this.rootDir)) {
      mkdirSync(this.rootDir, { recursive: true });
    }
  }

  registerLogFile(filePath: string) {
    const fileOnly = path.basename(filePath);
    const fullFilePath =
      path.extname(fileOnly) === '.logs' ? fileOnly : fileOnly.concat('.logs');

    this.filePath = path.join(this.rootDir, fullFilePath);
  }

  log(line: string) {
    return appendFile(this.filePath, line, 'utf8', (err) => {
      if (err)
        return this.logger.error(`Logging to file failed >> ${String(err)}`);
    });
  }

  private get uniqueFolderName() {
    const datetime = DateTime.fromJSDate(new Date());
    const weekday = datetime.weekdayLong?.toLowerCase();
    const weekNumber = datetime.weekNumber;
    const month = datetime.monthLong?.toLowerCase();
    const year = datetime.year;

    return `${year}_${month}_week${weekNumber}_${weekday}`;
  }
}

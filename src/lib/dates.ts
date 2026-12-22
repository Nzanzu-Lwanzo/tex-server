import { DateTime, DurationUnits } from 'luxon';

export const getDateDiffToNow = (
  comp: Date | string,
  unit: DurationUnits,
  get: 'minutes' | 'hours' | 'days' | 'weeks' | 'months' | 'years',
) => {
  const arg = typeof comp === 'string' ? new Date(comp) : comp;
  const date = DateTime.fromJSDate(arg);
  if (!date.isValid) return;
  return DateTime.now().diff(date, unit)[get];
};

export const formatLogDate = (date: string | Date, withSeconds = false) => {
  const _date = DateTime.fromJSDate(
    typeof date === 'string' ? new Date(date) : date,
  );

  if (!_date.isValid) return;

  return `${_date.day}.${_date.monthShort}.${_date.year} at ${_date.hour}:${_date.minute}`.concat(
    withSeconds ? `:${_date.second}` : '',
  );
};

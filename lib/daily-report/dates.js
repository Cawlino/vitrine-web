const TIMEZONE = 'America/Sao_Paulo';

const WEEKDAYS_PT = [
  'Domingo',
  'Segunda-feira',
  'Terça-feira',
  'Quarta-feira',
  'Quinta-feira',
  'Sexta-feira',
  'Sábado',
];

const MONTHS_PT_SHORT = [
  'jan',
  'fev',
  'mar',
  'abr',
  'mai',
  'jun',
  'jul',
  'ago',
  'set',
  'out',
  'nov',
  'dez',
];

/**
 * Formats a Date into YYYY-MM-DD in America/Sao_Paulo timezone.
 */
export function getBrtDateString(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);

  const year = parts.find((p) => p.type === 'year')?.value;
  const month = parts.find((p) => p.type === 'month')?.value;
  const day = parts.find((p) => p.type === 'day')?.value;
  return `${year}-${month}-${day}`;
}

/**
 * Shifts a YYYY-MM-DD calendar date by N days (UTC calendar math avoids DST bugs).
 */
export function shiftIsoDate(isoDate, deltaDays) {
  const [y, m, d] = isoDate.split('-').map(Number);
  const utc = new Date(Date.UTC(y, m - 1, d));
  utc.setUTCDate(utc.getUTCDate() + deltaDays);
  return utc.toISOString().slice(0, 10);
}

/**
 * Returns day-of-week (0=Sun..6=Sat) for a YYYY-MM-DD date.
 */
export function getIsoWeekday(isoDate) {
  const [y, m, d] = isoDate.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

export function formatBrShort(isoDate) {
  if (!isoDate || !isoDate.includes('-')) return isoDate || '—';
  const [, m, d] = isoDate.split('-');
  return `${d}/${m}`;
}

export function formatBrFull(isoDate) {
  if (!isoDate || !isoDate.includes('-')) return isoDate || '—';
  const [y, m, d] = isoDate.split('-');
  return `${d}/${m}/${y}`;
}

export function formatBrEditorial(isoDate) {
  if (!isoDate || !isoDate.includes('-')) return isoDate || '—';
  const [y, m, d] = isoDate.split('-').map(Number);
  const wd = WEEKDAYS_PT[getIsoWeekday(isoDate)];
  return `${wd}, ${String(d).padStart(2, '0')} ${MONTHS_PT_SHORT[m - 1]} ${y}`;
}

export function formatBrtTimestamp(date = new Date()) {
  return new Intl.DateTimeFormat('pt-BR', {
    timeZone: TIMEZONE,
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

/**
 * Computes all reporting date windows anchored to "today" in BRT (America/Sao_Paulo).
 * Optionally accepts overrideToday (YYYY-MM-DD) for testing Monday editions or past dates.
 */
export function buildReportWindows(now = new Date(), overrideToday = null) {
  const today = overrideToday || getBrtDateString(now);
  const yesterday = shiftIsoDate(today, -1); // D-1 (main daily focus)
  const dayBefore = shiftIsoDate(today, -2); // D-2 (daily comparison)

  // 7-day rolling windows ending yesterday
  const last7End = yesterday;
  const last7Start = shiftIsoDate(yesterday, -6);
  const prev7End = shiftIsoDate(last7Start, -1);
  const prev7Start = shiftIsoDate(prev7End, -6);

  // 28-day rolling windows ending yesterday (used on Mondays + new-query baseline)
  const last28End = yesterday;
  const last28Start = shiftIsoDate(yesterday, -27);
  const prev28End = shiftIsoDate(last28Start, -1);
  const prev28Start = shiftIsoDate(prev28End, -27);

  // GSC fresh lookup window (last 5 days ending yesterday)
  const gscFreshStart = shiftIsoDate(yesterday, -5);
  const gscFreshEnd = yesterday;

  const isMonday = getIsoWeekday(today) === 1;

  return {
    timezone: TIMEZONE,
    generatedAtIso: now.toISOString(),
    generatedAtBrt: formatBrtTimestamp(now),
    today,
    todayWeekdayPt: WEEKDAYS_PT[getIsoWeekday(today)],
    isMonday,
    yesterday,
    yesterdayShort: formatBrShort(yesterday),
    yesterdayFull: formatBrFull(yesterday),
    yesterdayEditorial: formatBrEditorial(yesterday),
    dayBefore,
    dayBeforeShort: formatBrShort(dayBefore),
    last7: { start: last7Start, end: last7End },
    prev7: { start: prev7Start, end: prev7End },
    last28: { start: last28Start, end: last28End },
    prev28: { start: prev28Start, end: prev28End },
    gscFreshLookup: { start: gscFreshStart, end: gscFreshEnd },
  };
}

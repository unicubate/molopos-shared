import {
  getYear,
  Locale,
  addWeeks,
  isFuture,
  isThisYear,
  startOfDay as startOfDayFns,
  subDays as subDaysFns,
  addDays as addDaysFns,
  addYears as addYearsFns,
  format as formatDateFns,
  addMonths as addMonthsFns,
} from "date-fns";
import { UTCDate, utc } from "@date-fns/utc";
import { de, enUS, es, fr, it, ru, enGB } from "date-fns/locale";
import { RecurrenceEnum } from "../data/recurences";
import type { DateLike, LocaleEnum } from "../index";
interface PropsRecurrence {
  date: Date;
  duration?: number;
  isRecurrence?: boolean;
  recurrence: RecurrenceEnum;
}
interface PropsScheduleCount {
  startedAt: Date;
  expiredAt: Date;
  recurrence: RecurrenceEnum;
}

const NOT_AVAILABLE = "N/A";

const dataFnsLocale: Partial<Record<LocaleEnum, Locale>> = {
  es: es,
  ru: ru,
  it: it,
  fr: fr,
  en: enGB,
  enUS: enUS,
  de: de,
};

export const dateTimeNowUtc = () => new Date();

/**
 * @example
 * formateDate("2026-01-01T09:00:00Z", "en-US"); // "1 Jan 2026 09:00"
 */
export const formateDate = (date: Date, locale: string) => {
  const formatString = isThisYear(date)
    ? locale === "en"
      ? "MMM dd, p"
      : "dd MMM p"
    : isFuture(date)
      ? "PPPp"
      : "Pp";

  return date
    ? formatDateFns(date, formatString, {
        locale: dataFnsLocale[locale],
      })
    : NOT_AVAILABLE;
};

/**
 * @example
 * formatedPP("2026-01-01", "en-US"); // "Apr 29, 2026"
 */
export const formatedPP = (date: DateLike, locale?: string) =>
  date
    ? formatDateFns(date, "PP", {
        locale: dataFnsLocale[locale],
      })
    : NOT_AVAILABLE;

/**
 * @example
 * formatedPPP("2026-01-01", "en-US"); // "April 29th 2026"
 */
export const formatedPPP = (date: DateLike, locale: string) =>
  date
    ? formatDateFns(date, "PPP", {
        locale: dataFnsLocale[locale],
      })
    : NOT_AVAILABLE;

/**
 * @example
 * formateddMMYYYY("2026-01-01", "en-US"); // "1 January 2026"
 */
export const formateddMMYYYY = (date: DateLike, locale: string) => {
  return date
    ? formatDateFns(date, "PPP", {
        locale: dataFnsLocale[locale],
      })
    : NOT_AVAILABLE;
};

/**
 * @example
 * formateddMMYYYYHHmm("2026-01-01", "en-US"); // "1 January 2026 00:00"
 */
export const formateddMMYYYYHHmm = (date: DateLike, locale: string) => {
  return date
    ? formatDateFns(date, "PPPp", {
        locale: dataFnsLocale[locale],
      })
    : NOT_AVAILABLE;
};

/**
 * @example
 * formateUnixIntegerPPp(1792794512, "en"); // "24 Oct 2026, 00:28"
 */
export const formateUnixIntegerPPp = (value: number, locale: string) => {
  return value
    ? formatDateFns(new Date(Number(value) * 1000), "PPp", {
        locale: dataFnsLocale[locale],
      })
    : NOT_AVAILABLE;
};

/**
 * @example
 * formateUnixIntegerToDate(1760282335); // "2026-10-12 17:18:55.239"
 */
export const formateUnixIntegerToDate = (value: number) => {
  return formatDateFns(
    new Date(Number(value) * 1000),
    "yyyy-MM-dd HH:mm:ss.SSS",
  );
};

/**
 * Temps restant jusqu'à la fin d'essai. Diminue à l'approche de `date`.
 * @example
 * // maintenant = 2026-12-28 14:00:00, fin = 2026-12-30 16:30:00
 * formateEndTrialDate(new Date(2026, 11, 30, 16, 30, 0)); // "2d 02:30:00"
 */
const pad2 = (value: number) => String(value).padStart(2, "0");
export const formateEndTrialDate = (date: Date) => {
  const end = date instanceof Date ? date : new Date(date);
  const remainingMs = Math.max(0, end.getTime() - dateTimeNowUtc().getTime());
  const totalSeconds = Math.floor(remainingMs / 1000);
  const days = Math.floor(totalSeconds / 86_400);
  const hours = Math.floor((totalSeconds % 86_400) / 3_600);
  const minutes = Math.floor((totalSeconds % 3_600) / 60);
  const seconds = totalSeconds % 60;
  const clock = `${pad2(hours)}:${pad2(minutes)}:${pad2(seconds)}`;

  return { days, clock, date: end };
};

/**
 * @example
 * formateHHmm("2026-01-01T00:00:00Z", "en-US"); // "00:00"
 */
export const formateHHmm = (date: Date, locale: string) =>
  formatDateFns(date, "p", { locale: dataFnsLocale[locale] });

/**
 * @example
 * formateHH("2026-01-01T00:00:00Z"); // "00:00"
 */
export const formateHH = (date: Date) => formatDateFns(date, "HH");

/**
 * @example
 * formatDateDDMMYYToUtc("2026-01-01T00:00:00Z", "en"); // "01/01/2026"
 */
export const formatDateDDMMYYToUtc = (date: Date, locale: string) =>
  formatDateFns(date, "P", { locale: dataFnsLocale[locale] });

/**
 * @example
 * formatDateFnsToDdMMYYYY("2026-01-01T00:00:00Z"); // "01-01-2026"
 */
export const formatDateFnsToDdMMYYYY = (date: Date) =>
  formatDateFns(date, "dd-MM-yyyy");

/**
 * @example
 * formatDateFnsToDdMMYYYYHHmmss("2026-01-01T00:00:00Z"); // "01-01-2026 00:00:00"
 */
export const formatDateFnsToDdMMYYYYHHmm = (date: Date) =>
  formatDateFns(date, "dd-MM-yyyy HH:mm");

/**
 * @example
 * formateDateMMyyyy("2026-01-01T00:00:00Z"); // "012026"
 */
export const formateDateMMyyyy = (date: Date) => formatDateFns(date, "MMyyyy");

/**
 * @example
 * formateDateMMyyyy("2026-01-01T00:00:00Z"); // "01012026"
 */
export const formateDateddMMyyyy = (date: Date) =>
  formatDateFns(date, "ddMMyyyy");

/**
 * @example
 * formateToyyyy("2026-01-01T00:00:00Z"); // 2026
 */
export const formateToyyyy = (date: Date) => getYear(date);

/**
 * @example
 * formateDateUnixInteger("2026-01-01T00:00:00Z"); // 1719168000
 */
export const formateDateUnixInteger = (date: Date) =>
  Number(formatDateFns(date, "t"));

/**
 *
 * @example
 * dateTimeNowUtcUnixInteger(); // 1719168000
 */
export const dateTimeNowUtcUnixInteger = () =>
  Number(formatDateFns(dateTimeNowUtc(), "t"));

/**
 * @example
 * addDaysToTimeNowUtcDate(1); // 2026-01-02
 */
export const addDaysToTimeNowUtcDate = (value: number) =>
  addDaysFns(dateTimeNowUtc(), Number(value));

/**
 * @example
 * addMonthsToTimeUtcUnixInteger({ month: 1 }); // 1719168000
 */
export const addMonthsToTimeUtcUnixInteger = ({
  date,
  month,
}: {
  month: number;
  date?: number;
}) => {
  const newDate = date ? new Date(Number(date) * 1000) : dateTimeNowUtc();
  return Number(formatDateFns(addMonthsFns(newDate, Number(month)), "t"));
};

/**
 * @example
 * addDaysToTimeUtcUnixInteger({ day: 1 }); // 1719168000
 */
export const addDaysToTimeUtcUnixInteger = ({
  date,
  day,
}: {
  day: number;
  date?: number;
}) => {
  const newDate = date ? new Date(Number(date) * 1000) : dateTimeNowUtc();
  return Number(formatDateFns(addDaysFns(newDate, Number(day)), "t"));
};

/**
 * @example
 * addYearsToTimeUtcUnixInteger({ year: 1 }); // 1719168000
 */
export const addYearsToTimeUtcUnixInteger = ({
  date,
  year,
}: {
  year: number;
  date?: number;
}) => {
  const newDate = date ? new Date(Number(date) * 1000) : dateTimeNowUtc();
  return Number(formatDateFns(addYearsFns(newDate, Number(year)), "t"));
};

/**
 * @example
 * addMonthsToTimeDateNowUtc(1); // 2026-01-02
 */
export const addMonthsToTimeDateNowUtc = (value: number) =>
  addMonthsFns(dateTimeNowUtc(), Number(value));

/**
 * @example
 * addDaysToTimeDateNowUtc(1); // 2026-01-02
 */
export const addDaysToTimeDateNowUtc = (value: number) =>
  addDaysFns(dateTimeNowUtc(), Number(value));

/**
 * @example
 * addDaysToTimeDateStartOfDayNowUtc(1); // 2026-01-02 00:00:00
 */
export const addDaysToTimeDateStartOfDayNowUtc = (value: number) =>
  new Date(
    startOfDayFns(addDaysFns(new UTCDate(dateTimeNowUtc()), Number(value))),
  );

/**
 * @example
 * addMonthsToTimeDate(new Date(), 1); // 2026-01-02
 */
export const addMonthsToTimeDate = (date: Date, value: number) =>
  addMonthsFns(date, Number(value));

/**
 * @example
 * addTrimestralMonthsToTimeDate(new Date(), 1); // 2026-01-02
 */
export const addTrimestralMonthsToTimeDate = (date: Date, value: number) =>
  addMonthsFns(date, Number(value) * 3);

/**
 * @example
 * addSemestralMonthsToTimeDate(new Date(), 1); // 2026-01-02
 */
export const addSemestralMonthsToTimeDate = (date: Date, value: number) =>
  addMonthsFns(date, Number(value) * 6);

/**
 * @example
 * addBimonthlyMonthsToTimeDate(new Date(), 1); // 2026-01-02
 */
export const addBimonthlyMonthsToTimeDate = (date: Date, value: number) =>
  addMonthsFns(date, Number(value) * 2);

/**
 * @example
 * addDaysToTimeDate(new Date(), 1); // 2026-01-02
 */
export const addDaysToTimeDate = (date: Date, value: number) =>
  addDaysFns(date, Number(value));

/**
 * @example
 * addDaysToNowTimeDate(1); // 2026-01-02
 */
export const addDaysToNowTimeDate = (date: Date, value: number) =>
  addDaysFns(dateTimeNowUtc(), Number(value));

/**
 * @example
 * substrateDaysToTimeDateNowUtc(1); // 2026-01-02
 */
export const substrateDaysToTimeDateNowUtc = (value: number) =>
  subDaysFns(dateTimeNowUtc(), Number(value));

/**
 * Prochaine échéance à partir de `date`, pas de maintenant.
 * Une date future est renvoyée telle quelle. Sinon on avance d'une période,
 * puis on rattrape les retards tant que le résultat n'est pas après maintenant.
 * @example
 * recurrenceDate({ date: today, recurrence: RecurrenceEnum.Monthly, isRecurrence: true })
 * // today + 1 month
 */

const nextOccurrenceByRecurrence: Record<
  RecurrenceEnum,
  (date: Date, duration: number) => Date
> = {
  [RecurrenceEnum.Weekly]: addWeeks,
  [RecurrenceEnum.Yearly]: addYearsFns,
  [RecurrenceEnum.Daily]: addDaysToNowTimeDate,
  [RecurrenceEnum.Monthly]: addMonthsToTimeDate,
  [RecurrenceEnum.Bimonthly]: addBimonthlyMonthsToTimeDate,
  [RecurrenceEnum.Trimestral]: addTrimestralMonthsToTimeDate,
  [RecurrenceEnum.Semestral]: addSemestralMonthsToTimeDate,
};

export const recurrenceDate = ({
  date,
  recurrence,
  duration = 1,
  isRecurrence = true,
}: PropsRecurrence): Date | null => {
  if (!isRecurrence) {
    return null;
  }

  const dateInit = date instanceof Date ? date : new Date(date);
  const now = dateTimeNowUtc();

  if (dateInit.getTime() > now.getTime()) {
    return dateInit;
  }

  const advance = nextOccurrenceByRecurrence[recurrence];
  let nextDate = advance(dateInit, duration);

  while (nextDate.getTime() <= now.getTime()) {
    const following = advance(nextDate, duration);
    if (following.getTime() <= nextDate.getTime()) {
      break;
    }
    nextDate = following;
  }

  return nextDate;
};

/**
 * @example
 * scheduleDate({ date: new Date(), duration: 1, recurrence: RecurrenceEnum.Monthly }); // 2026-01-02
 */
export const scheduleDate = ({
  date,
  duration,
  recurrence,
}: {
  date: Date;
  duration: number;
  recurrence: RecurrenceEnum;
}) => nextOccurrenceByRecurrence[recurrence](date, duration);

/**
 * Nombre d'échéances entre `startedAt` et `expiredAt` selon `recurrence`.
 * @example
 * scheduleCount({
 *   startedAt: new Date(2026, 0, 1),
 *   expiredAt: new Date(2026, 9, 1),
 *   recurrence: RecurrenceEnum.Monthly,
 * }); // 9
 */
export const scheduleCount = ({
  startedAt,
  expiredAt,
  recurrence,
}: PropsScheduleCount): number => {
  const start = startedAt instanceof Date ? startedAt : new Date(startedAt);
  const expired = expiredAt instanceof Date ? expiredAt : new Date(expiredAt);
  const advance = nextOccurrenceByRecurrence[recurrence];

  let scheduleCount = 0;
  let nextDate = advance(start, 1);

  while (nextDate.getTime() <= expired.getTime()) {
    scheduleCount += 1;
    const following = advance(nextDate, 1);
    if (following.getTime() <= nextDate.getTime()) {
      break;
    }
    nextDate = following;
  }

  return scheduleCount;
};

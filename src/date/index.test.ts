import { describe, expect, it, vi } from "vitest";
import {
  dateTimeNowUtc,
  dateTimeNowUtcUnixInteger,
  formateDateUnixInteger,
  recurrenceDate,
  addDaysToTimeDateStartOfDayNowUtc,
  addDaysToTimeDateNowUtc,
  formateDateMMyyyy,
  formateUnixIntegerPPp,
  scheduleDate,
  scheduleCount,
  addMonthsToTimeUtcUnixInteger,
  formateUnixIntegerToDate,
  formateEndTrialDate,
} from "./index";
import { RecurrenceEnum } from "../data/recurences";

describe("Date", () => {
  const pastDateTest = new Date(2025, 6, 10, 14, 0, 0);
  it("formateDDDateISO", () => {
    const dateNow = formateDateUnixInteger(new Date());
    expect(dateNow).not.toBeNull();
    expect(dateNow).toBeDefined();
  });

  it("dateTimeNowUtc", () => {
    const dateNow = dateTimeNowUtc();
    expect(dateNow).not.toBeNull();
    expect(dateNow).toBeDefined();
  });

  it("dateTimeNowUtcUnixInteger", () => {
    const dateNow = dateTimeNowUtcUnixInteger();
    expect(dateNow).not.toBeNull();
    expect(dateNow).toBeDefined();
  });

  it("formateDateUnixInteger", () => {
    const dateNow = formateDateUnixInteger(new Date());
    expect(dateNow).not.toBeNull();
    expect(dateNow).toBeDefined();
  });

  it("addDaysToTimeDateNowUtc", () => {
    const dateNow = addDaysToTimeDateNowUtc(1);
    expect(dateNow).not.toBeNull();
    expect(dateNow).toBeDefined();
  });

  it("addDaysToTimeDateStartOfDayNowUtc", () => {
    const dateNow = addDaysToTimeDateStartOfDayNowUtc(1);
    expect(dateNow).not.toBeNull();
    expect(dateNow).toBeDefined();
  });

  it("addMonthsToTimeNowUtcUnixInteger", () => {
    vi.useFakeTimers();
    const now = new Date(2026, 11, 28, 14, 0, 0);
    vi.setSystemTime(now);

    const unix = addMonthsToTimeUtcUnixInteger({ month: 1 });
    const expected = new Date(2027, 0, 28, 14, 0, 0);

    expect(unix).toBe(Math.floor(expected.getTime() / 1000));
    expect(formateUnixIntegerPPp(unix, "en")).toBe(
      formateUnixIntegerPPp(Math.floor(expected.getTime() / 1000), "en"),
    );

    vi.useRealTimers();
  });

  it("formateUnixIntegerToDate", () => {
    const date = new Date(2026, 9, 12, 17, 18, 55, 239);
    const unix = date.getTime() / 1000;
    const result = formateUnixIntegerToDate(unix);
    expect(result).toBe("2026-10-12 17:18:55.239");
  });

  it("formateEndTrialDate decreases as the end date approaches", () => {
    vi.useFakeTimers();
    const endTrial = new Date(2026, 11, 30, 16, 30, 0);

    vi.setSystemTime(new Date(2026, 11, 28, 14, 0, 0));
    expect(formateEndTrialDate(endTrial)).toStrictEqual({
      days: 2,
      clock: "02:30:00",
      date: endTrial,
    });

    vi.setSystemTime(new Date(2026, 11, 30, 14, 0, 0));
    expect(formateEndTrialDate(endTrial)).toStrictEqual({
      days: 0,
      clock: "02:30:00",
      date: endTrial,
    });

    vi.setSystemTime(new Date(2026, 11, 30, 16, 29, 50));
    expect(formateEndTrialDate(endTrial)).toStrictEqual({
      days: 0,
      clock: "00:00:10",
      date: endTrial,
    });

    vi.setSystemTime(new Date(2026, 11, 30, 16, 30, 0));
    expect(formateEndTrialDate(endTrial)).toStrictEqual({
      days: 0,
      clock: "00:00:00",
      date: endTrial,
    });

    vi.useRealTimers();
  });

  it("formateDateMMyyyy", () => {
    const dateNow = formateDateMMyyyy(pastDateTest);
    expect(dateNow).not.toBeNull();
    expect(dateNow).toBeDefined();
    expect(dateNow).toStrictEqual("072025");
  });

  it("formateUnixIntegerPPp", () => {
    const dateNow = formateUnixIntegerPPp(1792794512, "en");
    expect(dateNow).not.toBeNull();
    expect(dateNow).toBeDefined();
  });

  it("recurrenceDate catches up from the original past date", () => {
    vi.useFakeTimers();
    const pastDate = new Date(2026, 0, 15, 14, 0, 0);
    vi.setSystemTime(pastDate);

    const nextDate = (recurrence: RecurrenceEnum) =>
      recurrenceDate({
        recurrence,
        date: pastDate,
        isRecurrence: true,
      });

    expect(nextDate(RecurrenceEnum.Daily)).toStrictEqual(
      new Date(2026, 0, 16, 14, 0, 0),
    );
    expect(nextDate(RecurrenceEnum.Weekly)).toStrictEqual(
      new Date(2026, 0, 22, 14, 0, 0),
    );
    expect(nextDate(RecurrenceEnum.Monthly)).toStrictEqual(
      new Date(2026, 1, 15, 14, 0, 0),
    );
    expect(nextDate(RecurrenceEnum.Yearly)).toStrictEqual(
      new Date(2027, 0, 15, 14, 0, 0),
    );

    vi.useRealTimers();
  });

  it("recurrenceDate same day advances from that date", () => {
    vi.useFakeTimers();
    const today = new Date(2026, 0, 15, 14, 0, 0);
    vi.setSystemTime(today);

    const nextDate = (recurrence: RecurrenceEnum) =>
      recurrenceDate({
        date: today,
        recurrence,
        isRecurrence: true,
      });

    expect(nextDate(RecurrenceEnum.Daily)).toStrictEqual(
      new Date(2026, 0, 16, 14, 0, 0),
    );
    expect(nextDate(RecurrenceEnum.Weekly)).toStrictEqual(
      new Date(2026, 0, 22, 14, 0, 0),
    );
    expect(nextDate(RecurrenceEnum.Monthly)).toStrictEqual(
      new Date(2026, 1, 15, 14, 0, 0),
    );
    expect(nextDate(RecurrenceEnum.Yearly)).toStrictEqual(
      new Date(2027, 0, 15, 14, 0, 0),
    );

    vi.useRealTimers();
  });

  it("recurrenceDate returns dateInit when it is in the future", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 9, 1, 14, 0, 0));
    const futureDate = new Date(2026, 9, 10, 9, 30, 0);

    const nextDate = (recurrence: RecurrenceEnum) =>
      recurrenceDate({
        date: futureDate,
        recurrence,
        isRecurrence: true,
      });

    expect(nextDate(RecurrenceEnum.Daily)).toStrictEqual(futureDate);
    expect(nextDate(RecurrenceEnum.Weekly)).toStrictEqual(futureDate);
    expect(nextDate(RecurrenceEnum.Monthly)).toStrictEqual(futureDate);
    expect(nextDate(RecurrenceEnum.Yearly)).toStrictEqual(futureDate);

    vi.useRealTimers();
  });

  it("nextOccurrenceByRecurrence Daily", () => {
    // Daily avance depuis maintenant (addDaysToNowTimeDate), pas depuis `date`
    vi.useFakeTimers();
    const now = new Date(2026, 10, 28, 14, 0, 0);
    vi.setSystemTime(now);

    const nextDate = scheduleDate({
      duration: 1,
      recurrence: RecurrenceEnum.Daily,
      date: new Date(2026, 0, 15, 14, 0, 0),
    });
    expect(nextDate).toStrictEqual(new Date(2026, 10, 29, 14, 0, 0));

    vi.useRealTimers();
  });

  it("nextOccurrenceByRecurrence Weekly", () => {
    const date = new Date(2026, 0, 15, 14, 0, 0);
    const nextDate = scheduleDate({
      date,
      duration: 1,
      recurrence: RecurrenceEnum.Weekly,
    });
    expect(nextDate).toStrictEqual(new Date(2026, 0, 22, 14, 0, 0));
  });

  it("nextOccurrenceByRecurrence Monthly", () => {
    const date = new Date(2026, 0, 15, 14, 0, 0);
    const nextDate = scheduleDate({
      date,
      duration: 1,
      recurrence: RecurrenceEnum.Monthly,
    });
    expect(nextDate).toStrictEqual(new Date(2026, 1, 15, 14, 0, 0));
  });

  it("nextOccurrenceByRecurrence Yearly", () => {
    const date = new Date(2026, 0, 15, 14, 0, 0);
    const nextDate = scheduleDate({
      date,
      duration: 1,
      recurrence: RecurrenceEnum.Yearly,
    });
    expect(nextDate).toStrictEqual(new Date(2027, 0, 15, 14, 0, 0));
  });

  describe("calculateNextOccurrenceDate", () => {
    const startedAt = new Date(2026, 0, 1, 14, 0, 0);

    it("Monthly with long expiredAt", () => {
      // Jan 2026 → Oct 2026 = 9 mois
      expect(
        scheduleCount({
          startedAt,
          expiredAt: new Date(2026, 9, 1, 14, 0, 0),
          recurrence: RecurrenceEnum.Monthly,
        }),
      ).toStrictEqual(9);
    });

    it("Daily with long expiredAt", () => {
      // Daily part de maintenant : si expiredAt est dans le passé → 0
      vi.useFakeTimers();
      vi.setSystemTime(new Date(2026, 10, 28, 14, 0, 0));

      expect(
        scheduleCount({
          startedAt,
          expiredAt: new Date(2026, 0, 31, 14, 0, 0),
          recurrence: RecurrenceEnum.Daily,
        }),
      ).toStrictEqual(0);

      vi.useRealTimers();
    });

    it("Weekly with long expiredAt", () => {
      // Jan 1 → Apr 2 = 13 semaines
      expect(
        scheduleCount({
          startedAt,
          expiredAt: new Date(2026, 3, 2, 14, 0, 0),
          recurrence: RecurrenceEnum.Weekly,
        }),
      ).toStrictEqual(13);
    });

    it("Yearly with long expiredAt", () => {
      // Jan 2026 → Jan 2030 = 4 ans
      expect(
        scheduleCount({
          startedAt,
          expiredAt: new Date(2030, 0, 1, 14, 0, 0),
          recurrence: RecurrenceEnum.Yearly,
        }),
      ).toStrictEqual(4);
    });
  });
});

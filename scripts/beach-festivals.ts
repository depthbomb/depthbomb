import type { ChicagoDate } from "./beach-calendar.ts";
// Gregorian day of year of the first day of the Chinese lunisolar year.
// Derived from System.Globalization.ChineseLunisolarCalendar (1901 through 2100).
// Reference dates: https://www.hko.gov.hk/en/gts/time/conversion.htm
const newYearDay = [
  50, 39, 29, 47, 35, 25, 44, 33, 22, 41, 30, 49, 37, 26, 45, 34, 23, 42, 32, 51, // 1901 to 1920
  39, 28, 47, 36, 24, 44, 33, 23, 41, 30, 48, 37, 26, 45, 35, 24, 42, 31, 50, 39, // 1921 to 1940
  27, 46, 36, 25, 44, 33, 22, 41, 29, 48, 37, 27, 45, 34, 24, 43, 31, 49, 39, 28, // 1941 to 1960
  46, 36, 25, 44, 33, 21, 40, 30, 48, 37, 27, 46, 34, 23, 42, 31, 49, 38, 28, 47, // 1961 to 1980
  36, 25, 44, 33, 51, 40, 29, 48, 37, 27, 46, 35, 23, 41, 31, 50, 38, 28, 47, 36, // 1981 to 2000
  24, 43, 32, 22, 40, 29, 49, 38, 26, 45, 34, 23, 41, 31, 50, 39, 28, 47, 36, 25, // 2001 to 2020
  43, 32, 22, 41, 29, 48, 37, 26, 44, 34, 23, 42, 31, 50, 39, 28, 46, 35, 24, 43, // 2021 to 2040
  32, 22, 41, 30, 48, 37, 26, 45, 33, 23, 42, 32, 50, 39, 28, 46, 35, 24, 43, 33, // 2041 to 2060
  21, 40, 29, 48, 36, 26, 45, 34, 23, 42, 31, 50, 38, 27, 46, 36, 24, 43, 33, 22, // 2061 to 2080
  40, 29, 48, 37, 26, 45, 34, 24, 41, 30, 49, 38, 27, 46, 36, 25, 43, 32, 21, 40 // 2081 to 2100
];
const chineseDate = new Intl.DateTimeFormat("en-US-u-ca-chinese", {
  month: "numeric",
  day: "numeric",
  timeZone: "UTC"
});

export function isLanternSeason({ year, month, day }: Pick<ChicagoDate, "year" | "month" | "day">) {
  if (month > 3) {
    return false;
  }

  // Compare civil dates. The Chicago clock determines which date the visitor sees.
  const civilDate = Date.UTC(year, month - 1, day);
  const first = newYearDay[year - 1901];
  if (first !== undefined) {
    const ordinal = 1 + (civilDate - Date.UTC(year, 0, 1)) / 86_400_000;
    return ordinal >= first && ordinal < first + 15;
  }

  const lunar = Object.fromEntries(chineseDate.formatToParts(civilDate).map(part => [part.type, part.value]));
  return lunar.month === "1" && Number(lunar.day) <= 15;
}

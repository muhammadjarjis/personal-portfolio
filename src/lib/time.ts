const formatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Jakarta",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

/** Local time in Bandung, e.g. "08:05 WIB". */
export const bandungTime = (date: Date): string => `${formatter.format(date)} WIB`;

import type { Bucket } from "@/lib/page-views/trends";

export const formatCount = (count: number) => count.toLocaleString("en-US");

/** `2026-12-06` as `12/6`. */
export const formatDay = (day: string) => `${Number(day.slice(5, 7))}/${Number(day.slice(8, 10))}`;

/** `2026-12-06` as `2026/12/6`, for when the days on show may span years. */
export const formatFullDay = (day: string) => `${day.slice(0, 4)}/${formatDay(day)}`;

/** `2026/12/26`, or `2026/12/20 – 12/26` for a week. */
export const formatBucket = ({ from, to }: Bucket) =>
  from === to ? formatFullDay(from) : `${formatFullDay(from)} – ${formatDay(to)}`;

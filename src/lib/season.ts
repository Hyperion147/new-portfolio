export const seasonMonthFormat = { month: "numeric", timeZone: "Asia/Kolkata" } as const;
export const previewMonthParam = "preview-month";

export const seasonsByMonth = [
    "winter", "winter", "spring", "summer", "summer", "monsoon",
    "monsoon", "monsoon", "monsoon", "post-monsoon", "post-monsoon", "christmas",
] as const;

const monthInIndia = new Intl.DateTimeFormat("en-US", seasonMonthFormat);

export function getSeason(date = new Date()) {
    return seasonsByMonth[Number(monthInIndia.format(date)) - 1];
}

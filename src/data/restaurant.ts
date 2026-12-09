export const restaurant = {
  name: "One Bite Chikodi",
  address:
    "CHHM+743 Trimurti Towers, K C Road, opposite Kaveri Hotel, Jai Nagar, Chikkodi, Karnataka 591201",
  phone: "+91 9916448888",
  tel: "tel:+919916448888",
  instagramHandle: "one_bite_chikodi",
  maps: "https://maps.app.goo.gl/AgJAThtjZaRQcsKH8",
  timezone: "Asia/Kolkata",
  opens: "11:00",
  closes: "22:30",
};
export function displayTime(time: string) {
  const [hour, minute] = time.split(":").map(Number);
  return `${hour % 12 || 12}:${String(minute).padStart(2, "0")} ${hour < 12 ? "AM" : "PM"}`;
}
export const hours = `${displayTime(restaurant.opens)} – ${displayTime(restaurant.closes)}`;
export function statusAt(date: Date) {
  const time = new Intl.DateTimeFormat("en-GB", {
    timeZone: restaurant.timezone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(date);
  const open = time >= restaurant.opens && time < restaurant.closes;
  return {
    open,
    label: open ? "Open now" : "Currently closed",
    next: open
      ? `Closes at ${displayTime(restaurant.closes)}`
      : `Opens ${time >= restaurant.closes ? "tomorrow " : ""}at ${displayTime(restaurant.opens)}`,
  };
}

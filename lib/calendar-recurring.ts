export type CalendarDayMarker = {
  id: string;
  title: string;
  recurring: true;
};

/** Map recurring published schedules onto days in a calendar month. */
export function recurringMarkersForDay(
  year: number,
  month: number,
  day: number,
): CalendarDayMarker[] {
  const markers: CalendarDayMarker[] = [];
  const weekday = new Date(year, month, day).getDay();

  if (weekday === 1) {
    if (day <= 7) {
      markers.push({ id: "hh-meeting", title: "Helping Hands Meeting", recurring: true });
    }
    markers.push({ id: "sewing-ladies", title: "Sewing Ladies", recurring: true });
  }

  if (weekday === 4 && day <= 7 && isFirstThursdaySeason(month)) {
    markers.push({ id: "first-thursday", title: "First Thursday Lunch", recurring: true });
  }

  if (weekday === 2) {
    markers.push({ id: "faf-sort", title: "Furnish a Future sorting", recurring: true });
  }

  return markers;
}

function isFirstThursdaySeason(month: number) {
  return month >= 8 || month <= 4;
}
/**
 * Date utility functions for week calculations
 */

/**
 * Get the start of the week (Monday) for a given date
 */
export function getWeekStart(date) {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  d.setDate(diff);
  d.setHours(0, 0, 0, 0);
  return d;
}

/**
 * Get the end of the week (Sunday) for a given date
 */
export function getWeekEnd(date) {
  const start = getWeekStart(date);
  const end = new Date(start);
  end.setDate(end.getDate() + 6);
  end.setHours(23, 59, 59, 999);
  return end;
}

/**
 * Get all days in a week starting from the week start
 */
export function getWeekDays(weekStart) {
  const days = [];
  for (let i = 0; i < 7; i++) {
    const day = new Date(weekStart);
    day.setDate(day.getDate() + i);
    days.push(day);
  }
  return days;
}

/**
 * Format date as YYYY-MM-DD for storage keys
 */
export function formatDateKey(date) {
  return date.toISOString().split('T')[0];
}

/**
 * Get week key for storage (e.g., "2024-W01")
 */
export function getWeekKey(date) {
  const weekStart = getWeekStart(date);
  const year = weekStart.getFullYear();
  const oneJan = new Date(year, 0, 1);
  const numberOfDays = Math.floor((weekStart - oneJan) / (24 * 60 * 60 * 1000));
  const weekNumber = Math.ceil((numberOfDays + oneJan.getDay() + 1) / 7);
  return `${year}-W${weekNumber.toString().padStart(2, '0')}`;
}

/**
 * Format date for display (e.g., "Mon", "Dec 10")
 */
export function formatDayName(date) {
  return date.toLocaleDateString('en-US', { weekday: 'short' });
}

export function formatDayDate(date) {
  return date.getDate();
}

export function formatMonthDay(date) {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

/**
 * Format week range for display (e.g., "Dec 9 - Dec 15, 2024")
 */
export function formatWeekRange(weekStart) {
  const weekEnd = getWeekEnd(weekStart);
  const startMonth = weekStart.toLocaleDateString('en-US', { month: 'short' });
  const endMonth = weekEnd.toLocaleDateString('en-US', { month: 'short' });
  const year = weekEnd.getFullYear();
  
  if (startMonth === endMonth) {
    return `${startMonth} ${weekStart.getDate()} - ${weekEnd.getDate()}, ${year}`;
  }
  return `${startMonth} ${weekStart.getDate()} - ${endMonth} ${weekEnd.getDate()}, ${year}`;
}

/**
 * Check if two dates are the same day
 */
export function isSameDay(date1, date2) {
  return formatDateKey(date1) === formatDateKey(date2);
}

/**
 * Check if a date is today
 */
export function isToday(date) {
  return isSameDay(date, new Date());
}

/**
 * Navigate to previous week
 */
export function getPreviousWeek(currentWeekStart) {
  const prev = new Date(currentWeekStart);
  prev.setDate(prev.getDate() - 7);
  return prev;
}

/**
 * Navigate to next week
 */
export function getNextWeek(currentWeekStart) {
  const next = new Date(currentWeekStart);
  next.setDate(next.getDate() + 7);
  return next;
}

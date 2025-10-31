export function generateSlotsForDay(
  date: Date,
  startHour = 7,
  endHour = 17,
  interval = 120, // minutes between slots
  capacity = 5
) {
  const slots = [];
  let current = new Date(date);
  current.setHours(startHour, 0, 0, 0);

  const end = new Date(date);
  end.setHours(endHour, 0, 0, 0);

  while (current < end) {
    const startTime = new Date(current);
    slots.push({
      startTime,
      capacity,
      bookedCount: 0,
    });
    current = new Date(current.getTime() + interval * 60000);
  }

  return slots;
}
function solution(D) {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const sums = { "Mon": 0, "Tue": 0, "Wed": 0, "Thu": 0, "Fri": 0, "Sat": 0, "Sun": 0 };
  const counts = { "Mon": 0, "Tue": 0, "Wed": 0, "Thu": 0, "Fri": 0, "Sat": 0, "Sun": 0 };

  // Step 1: Sum all values by weekday
  for (let dateStr in D) {
    const date = new Date(dateStr);
    const dayIndex = (date.getDay() + 6) % 7; // convert Sun=0 to 6
    const dayName = days[dayIndex];
    sums[dayName] += D[dateStr];
    counts[dayName]++;
  }

  // Step 2: Average multiple entries for the same day
  for (let day of days) {
    if (counts[day] > 0) sums[day] = Math.round(sums[day] / counts[day]);
    else sums[day] = null; // mark missing days
  }

  // Step 3: Fill missing using average of previous and next
  for (let i = 0; i < 7; i++) {
    if (sums[days[i]] === null) {
      // Find previous value
      let prev = (i - 1 + 7) % 7;
      while (sums[days[prev]] === null) prev = (prev - 1 + 7) % 7;

      // Find next value
      let next = (i + 1) % 7;
      while (sums[days[next]] === null) next = (next + 1) % 7;

      sums[days[i]] = Math.round((sums[days[prev]] + sums[days[next]]) / 2);
    }
  }

  return sums;
}

module.exports = solution;

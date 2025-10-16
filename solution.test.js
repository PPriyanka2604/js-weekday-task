const solution = require('./solution');

// Test 1: Normal case
test('groups values by weekday', () => {
  const D = {
    "2020-01-01": 4,
    "2020-01-02": 6,
    "2020-01-03": 6,
    "2020-01-04": 8,
    "2020-01-05": 2,
    "2020-01-06": 6,
    "2020-01-07": 2,
    "2020-01-08": 2
  };
  expect(solution(D)).toEqual({
    "Mon": 6,
    "Tue": 2,
    "Wed": 3, // 4+2 / 2
    "Thu": 6,
    "Fri": 6,
    "Sat": 8,
    "Sun": 2
  });
});

// Test 2: Missing days
test('fills missing days with average of previous and next', () => {
  const D = {
    "2020-01-06": 12, // Mon
    "2020-01-04": 12, // Sat
    "2020-01-05": 14, // Sun
    "2020-01-07": 4   // Tue
  };
  expect(solution(D)).toEqual({
    "Mon": 12,
    "Tue": 4,
    "Wed": 8,  // average of Tue=4 and Thu=12
    "Thu": 10, // average of Wed=8 and Fri=12
    "Fri": 11, // average of Thu=10 and Sat=12
    "Sat": 12,
    "Sun": 14
  });
});

const date = new Date('2026-07-27T09:30:00+09:00');
const options = {
  hour: 'numeric',
  minute: 'numeric',
  hour12: true,
  timeZone: 'Asia/Seoul',
};

const formatter = new Intl.DateTimeFormat('ko', options);
const formatted = formatter.format(date);
const parts = formatter.formatToParts(date);

console.log(formatted);

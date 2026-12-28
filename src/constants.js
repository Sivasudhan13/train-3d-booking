export const COACHES = [
  ['S1 Sleeper', 250, 0x1f5fa8],
  ['B1 AC 3 Tier', 650, 0xb8322c],
  ['A1 AC 2 Tier', 950, 0x2e7d4f],
  ['C1 Chair Car', 200, 0xd98b12],
];

export const RIDES = ['Side view', 'Driver seat', 'Window seat', 'Drone view'];

export const perCoach = (cur) => (cur === 2 ? 6 : 8);

export const berthKind = (cur, n) => {
  const arr =
    cur === 3
      ? ['W', 'M', 'A', 'W', 'W', 'M', 'A', 'W']
      : cur === 2
      ? ['L', 'U', 'L', 'U', 'SL', 'SU']
      : ['L', 'M', 'U', 'L', 'M', 'U', 'SL', 'SU'];
  return arr[(n - 1) % perCoach(cur)];
};

export const bayOf = (cur, n) => Math.floor((n - 1) / perCoach(cur));

export const berthLabel = (cur, n) => `${n} ${berthKind(cur, n)}`;

export const isBerthTaken = (booked, cur, n) =>
  n % 7 === 0 || n % 5 === 0 || (booked[cur] || []).includes(n);

export const DEFAULT_OPTIONS = {
  time: 'eve',
  vol: 0.8,
  vendor: true,
  people: true,
  shake: true,
  shadow: true,
};

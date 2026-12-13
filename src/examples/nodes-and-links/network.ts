const luke = { name: 'Luke', x: 300, y: 50 };
const leia = { name: 'Leia', x: 120, y: 225 };
const han = { name: 'Han', x: 480, y: 225 };

export const nodes = [luke, leia, han];

export const links = [
  { source: luke, target: leia },
  { source: luke, target: han },
  { source: leia, target: han },
];

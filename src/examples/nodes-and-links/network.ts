const luke = { name: 'Luke', x: 300, y: 65, label: 'above' };
const leia = { name: 'Leia', x: 120, y: 240, label: 'below' };
const han = { name: 'Han', x: 480, y: 240, label: 'below' };

export const nodes = [luke, leia, han];

export const links = [
  { source: luke, target: leia },
  { source: luke, target: han },
  { source: leia, target: han },
];

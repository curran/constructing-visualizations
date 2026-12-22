const shortNames = new Map([
  ['180', 'DR Congo'],
  ['364', 'Iran'],
  ['643', 'Russia'],
  ['826', 'United Kingdom'],
  ['834', 'Tanzania'],
  ['840', 'United States'],
]);

export const shortName = (node: { data: { id: string; name: string } }) =>
  shortNames.get(node.data.id) ?? node.data.name;

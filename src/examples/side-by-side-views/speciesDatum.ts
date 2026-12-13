export interface SpeciesDatum {
  species: string;
  value: number;
}

export const barXValue = (datum: SpeciesDatum) => datum.species;
export const barYValue = (datum: SpeciesDatum) => datum.value;
export const barColorValue = (datum: SpeciesDatum) => datum.species;

export function routeNaive(venues: number[], target: number): number[] {
  for (let i = 0; i < venues.length; i++) {
    for (let j = i + 1; j < venues.length; j++) {
      if (venues[i] + venues[j] === target) {
        return [i, j];
      }
    }
  }
  return [];
}


export function routeOptimized(
  venues: number[],
  target: number
): number[] {
  const map = new Map<number, number>();

  for (let i = 0; i < venues.length; i++) {
    const needed = target - venues[i];

    if (map.has(needed)) {
      return [map.get(needed)!, i];
    }

    map.set(venues[i], i);
  }

  return [];
}


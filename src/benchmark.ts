import { routeNaive } from "./route";
import { routeOptimized } from "./routeOptimized";

function genData(size: number): number[] {
  return Array.from({ length: size }, () =>
    Math.floor(Math.random() * 100000)
  );
}

function benchmark(
  fn: Function,
  venues: number[],
  target: number,
  label: string
) {
  const start = process.hrtime.bigint();
  const result = fn(venues, target);
  const end = process.hrtime.bigint();

  const ms = Number(end - start) / 1e6;

  console.log(`${label}:`);
  console.log("Result:", result);
  console.log(`Time: ${ms.toFixed(2)} ms\n`);
}

// ---- RUN ----

// ---------- Optimized (large dataset) ----------
const SIZE = 1_000_000;
console.log(`Generating ${SIZE} venues...`);

const venues = genData(SIZE);

// Ensure a valid solution exists in the large dataset
venues[123] = 500000;
venues[456789] = 500000;

const target = 1_000_000;

benchmark(routeOptimized, venues, target, "Optimized O(n)");


// ---------- Naive (small dataset) ----------
const SMALL_SIZE = 5000;
console.log(`\nGenerating ${SMALL_SIZE} venues for naive...`);

const smallVenues = genData(SMALL_SIZE);

// Ensure a valid solution exists in the small dataset
smallVenues[10] = 400000;
smallVenues[20] = 600000;

benchmark(routeNaive, smallVenues, target, "Naive O(n²) (5k)");

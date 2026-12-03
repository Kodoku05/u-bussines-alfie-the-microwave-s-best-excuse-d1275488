import { mkdirSync, writeFileSync } from 'node:fs';

// The turntable still runs while the food stays frozen.
const entry = 'I thought if I spun your burrito fast enough, the ice crystals would get carsick.';
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', entry, 'utf8');

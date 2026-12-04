'use strict';
// Standalone console exercise: guard an empty array because do...while executes once before checking.
function printSamples(records) {
  if (!records.length) return;
  let index = 0;
  do { console.log(records[index].name); index++; } while (index < records.length);
}
printSamples([{name: 'Desert Stargazing'}, {name: 'Lunar Observation'}]);
printSamples([]);

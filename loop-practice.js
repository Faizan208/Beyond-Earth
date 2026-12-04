(function () {
  'use strict';
  // Separate console-only exercise. A do...while executes once before checking its condition.
  function printSamples(records) {
    if (!records.length) {
      console.log('[do...while] Empty sample array: skipped by guard.');
      return;
    }
    let index = 0;
    do {
      console.log('[do...while] Record ' + (index + 1) + ': ' + records[index].name);
      index++;
    } while (index < records.length);
  }
  printSamples([{name: 'Desert Stargazing'}, {name: 'Lunar Observation'}]);
  printSamples([]);
})();

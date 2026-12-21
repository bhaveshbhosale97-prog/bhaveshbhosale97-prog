'use strict';
const fs = require('node:fs');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const path = require('node:path');

// Exercise the exact decision function used in the offline experiment.
const html = fs.readFileSync(path.join(__dirname, 'lab.html'), 'utf8');
const logic = html.split('<script id="logic">')[1].split('</script>')[0];
const evaluate = vm.runInNewContext(logic + '\nevaluateSample');
const normal = { stop:false, contact:true, fresh:true, mv:3300, ma:180, temp:38 };
const checks = [
  ['nominal', {}, 'PASS'],
  ['low edge', {mv:3140}, 'PASS'],
  ['high edge', {mv:3460}, 'PASS'],
  ['under voltage', {mv:3139}, 'FAIL'],
  ['over voltage', {mv:3461}, 'FAIL'],
  ['current edge', {ma:500}, 'PASS'],
  ['overcurrent', {ma:501}, 'FAIL'],
  ['temperature edge', {temp:65}, 'FAIL'],
  ['below temperature edge', {temp:64.9}, 'PASS'],
  ['poor contact', {contact:false}, 'RESEAT'],
  ['stale readings', {fresh:false}, 'INVALID'],
  ['NaN', {mv:NaN}, 'INVALID'],
  ['missing current', {ma:undefined}, 'INVALID'],
  ['negative current', {ma:-1}, 'INVALID'],
  ['unknown contact', {contact:null}, 'INVALID'],
  ['bad contact with high current', {contact:false,ma:720}, 'RESEAT'],
  ['stale high temperature', {fresh:false,temp:80}, 'INVALID'],
  ['stop overrides everything', {stop:true,contact:false,fresh:false,ma:720}, 'ABORT']
];
for (const [name, patch, expected] of checks) {
  const [actual] = evaluate({...normal, ...patch});
  assert.equal(actual, expected, name);
  console.log(name, '->', actual);
}
console.log(checks.length + ' checks passed');

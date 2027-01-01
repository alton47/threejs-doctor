#!/usr/bin/env node
import { run } from '../src/run.js';

run(process.argv.slice(2)).then(
  (code) => { process.exitCode = code; },
  (error) => { console.error(`threejs-doctor: ${error.message}`); process.exitCode = 2; },
);

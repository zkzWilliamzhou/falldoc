#!/usr/bin/env node
import { Core, createCore } from './index.js';
function main() { const core = createCore({ name: "falldoc", version: "0.1.0" }); console.log(core.execute(process.argv[2] || 'default')); }
main();

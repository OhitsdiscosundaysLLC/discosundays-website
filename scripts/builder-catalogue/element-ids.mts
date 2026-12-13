import { ELEMENTS } from '../../lib/builder/elements.ts';
import { writeFileSync } from 'node:fs';
writeFileSync('/tmp/el-ids.json', JSON.stringify(ELEMENTS.map((e) => e.id)));
console.log(ELEMENTS.length);

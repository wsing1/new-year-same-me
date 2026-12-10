import { cp, writeFile } from 'node:fs/promises';

await cp(new URL('../src/',import.meta.url),new URL('../dist/',import.meta.url),{recursive:true});
await writeFile(new URL('../dist/.nojekyll',import.meta.url),'');
console.log('Static production files are ready in dist/.');


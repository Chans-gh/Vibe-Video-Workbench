import {catalog,validateCatalog} from '../src/content/catalog.ts';
const result=validateCatalog(catalog);
if(!result.ok)throw new Error(result.errors.join('\n'));
console.log(`Catalog valid: ${catalog.units.length} candidates, ${catalog.scenes.length} scenes, ${catalog.units.filter(u=>u.availability==='available').length} available`);

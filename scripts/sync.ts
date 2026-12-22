import { mkdir, writeFile } from 'node:fs/promises';
import { parseArgs } from 'node:util';
import openapiTS, { astToString } from 'openapi-typescript';

const { values } = parseArgs({ options: { site: { type: 'string', default: 'https://0x00.community' } } });
const site = values.site!.replace(/\/+$/, '');

const res = await fetch(`${site}/api/openapi.json`);
if (!res.ok) throw new Error(`${site}/api/openapi.json answered ${res.status}`);
const contract = (await res.json()) as { openapi?: string; info?: { version?: string } };
if (!contract.openapi?.startsWith('3.1') || !contract.info?.version) {
	throw new Error(`${site} did not serve an OpenAPI 3.1 document with a version`);
}

const types = astToString(await openapiTS(contract as never, { alphabetize: true, exportType: true }));
await mkdir('contract', { recursive: true });
await writeFile('contract/openapi.json', `${JSON.stringify(contract, null, '\t')}\n`);
await writeFile('src/api/schema.ts', types);
console.log(`Pinned contract ${contract.info.version} from ${site}`);

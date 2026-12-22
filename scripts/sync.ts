import { mkdir, writeFile } from 'node:fs/promises';
import { parseArgs } from 'node:util';
import openapiTS, { astToString } from 'openapi-typescript';

const { values } = parseArgs({
	options: { site: { type: 'string', default: 'https://0x00.community' }, version: { type: 'string' } },
});
const site = values.site!.replace(/\/+$/, '');
const url = values.version ? `${site}/contract/${values.version}.json` : `${site}/api/openapi.json`;

const res = await fetch(url);
if (!res.ok) throw new Error(`${url} answered ${res.status}`);
const contract = (await res.json()) as { openapi?: string; info?: { version?: string } };
if (!contract.openapi?.startsWith('3.1') || !contract.info?.version) {
	throw new Error(`${url} is not an OpenAPI 3.1 document with a version`);
}
if (values.version && contract.info.version !== values.version) {
	throw new Error(`${url} holds version ${contract.info.version}, not ${values.version}`);
}

const types = astToString(await openapiTS(contract as never, { alphabetize: true, exportType: true }));
await mkdir('contract', { recursive: true });
await writeFile('contract/openapi.json', `${JSON.stringify(contract, null, '\t')}\n`);
await writeFile('src/api/schema.ts', types);
console.log(`Pinned contract ${contract.info.version} from ${site}`);

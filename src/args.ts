import { usage } from './errors';

export function id(value: string | undefined, what = 'id'): number {
	const n = Number(value?.replace(/^[#c]/, ''));
	if (!Number.isSafeInteger(n) || n <= 0) throw usage(`expected a numeric ${what}, got ${value ?? 'nothing'}`);
	return n;
}

export const page = (value: string | undefined) => (value === undefined ? undefined : id(value, 'page'));

export function required(value: string | undefined, what: string): string {
	if (!value) throw usage(`missing ${what}`);
	return value;
}

export function oneOf<T extends string>(list: readonly T[], value: string | undefined, what: string): T | undefined {
	if (value === undefined) return undefined;
	if (!(list as readonly string[]).includes(value)) throw usage(`${what} is one of ${list.join(', ')}`);
	return value as T;
}

export const every =
	<T extends string>() =>
	<const L extends readonly T[]>(list: L & ([Exclude<T, L[number]>] extends [never] ? unknown : never)): L =>
		list;

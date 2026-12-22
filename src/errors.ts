import type { components } from './api/schema';

export type ErrorKey = components['schemas']['Error']['error'];

export type ErrorClass =
	'internal' | 'usage' | 'auth' | 'forbidden' | 'not_found' | 'invalid' | 'conflict' | 'rate' | 'network';

export const EXIT_STATUS: Record<ErrorClass, number> = {
	internal: 1,
	usage: 2,
	auth: 3,
	forbidden: 4,
	not_found: 5,
	invalid: 6,
	conflict: 7,
	rate: 8,
	network: 9,
};

type Entry = readonly [code: string, cls: ErrorClass, message: string];

const SITE_ERRORS: Record<ErrorKey, Entry> = {
	articleBody: ['INVALID_ARTICLE_BODY', 'invalid', 'The article body is missing or too long.'],
	auth: ['AUTH_REQUIRED', 'auth', 'Sign in first: run `0x00-forum login` or set FORUM_CLI_TOKEN.'],
	banned: ['BANNED', 'forbidden', 'This account is banned.'],
	board: ['INVALID_BOARD', 'invalid', 'No such board, or you may not post there.'],
	body: ['INVALID_BODY', 'invalid', 'The body is missing or too long.'],
	builtin: ['BUILTIN', 'forbidden', 'Built-in groups cannot be changed.'],
	captcha: ['CAPTCHA', 'forbidden', 'The human check failed.'],
	code: ['INVALID_CODE', 'invalid', 'The code is wrong or has expired.'],
	conflict: ['CONFLICT', 'conflict', 'Someone changed this in the meantime; reload and try again.'],
	denied: ['LOGIN_DENIED', 'auth', 'The sign-in was denied in the browser.'],
	depth: ['TOO_DEEP', 'invalid', 'Replies cannot nest any deeper here.'],
	draft: ['DRAFT', 'invalid', 'This needs a published article, not a draft.'],
	email: ['INVALID_EMAIL', 'invalid', 'That email address is not valid.'],
	expiry: ['INVALID_EXPIRY', 'invalid', 'Tokens last 1 to 366 days.'],
	forbidden: ['FORBIDDEN', 'forbidden', 'You may not do that.'],
	github: ['GITHUB', 'internal', 'GitHub sign-in failed.'],
	githubEmail: ['GITHUB_EMAIL', 'invalid', 'The GitHub account has no verified email.'],
	githubState: ['GITHUB_STATE', 'invalid', 'The GitHub sign-in expired; start again.'],
	githubTaken: ['GITHUB_TAKEN', 'conflict', 'That GitHub account belongs to another member.'],
	image: ['INVALID_IMAGE', 'invalid', 'Not an image the forum accepts.'],
	lastOwner: ['LAST_OWNER', 'conflict', 'The last owner cannot leave.'],
	links: ['TOO_MANY_LINKS', 'invalid', 'Too many links for a new account.'],
	locked: ['LOCKED', 'forbidden', 'This is locked.'],
	name: ['INVALID_NAME', 'invalid', 'Names are 2 to 24 letters, digits, - or _.'],
	nameTaken: ['NAME_TAKEN', 'conflict', 'That name is taken.'],
	network: ['NETWORK', 'network', 'The site could not be reached.'],
	noSuchUser: ['NO_SUCH_USER', 'not_found', 'No such member.'],
	notFound: ['NOT_FOUND', 'not_found', 'Not found.'],
	origin: ['ORIGIN', 'forbidden', 'The request came from another origin.'],
	passkey: ['PASSKEY', 'invalid', 'The passkey check failed.'],
	path: ['INVALID_PATH', 'invalid', 'That file path is not valid.'],
	pending: ['PENDING', 'auth', 'The sign-in has not been approved yet.'],
	policy: ['INVALID_POLICY', 'invalid', 'No such policy.'],
	rate: ['RATE_LIMITED', 'rate', 'Too many requests; wait a moment.'],
	reauth: ['REAUTH', 'auth', 'Sign in to the site again in the browser, then retry.'],
	resource: ['INVALID_RESOURCE', 'invalid', 'No such resource.'],
	scope: [
		'MISSING_SCOPE',
		'forbidden',
		'This token lacks the scope for that; sign in again with `0x00-forum login` or use a token that has it.',
	],
	scopes: ['INVALID_SCOPES', 'invalid', 'Unknown or missing token scopes.'],
	secondFactor: ['SECOND_FACTOR', 'auth', 'A second factor is required.'],
	secondFactorExpired: ['SECOND_FACTOR_EXPIRED', 'auth', 'The second-factor step expired; sign in again.'],
	sendFailed: ['SEND_FAILED', 'internal', 'The site could not send the email.'],
	slug: ['INVALID_SLUG', 'invalid', 'That slug is not valid.'],
	slugTaken: ['SLUG_TAKEN', 'conflict', 'That slug is taken.'],
	spaceName: ['INVALID_SPACE_NAME', 'invalid', 'That project name is not valid.'],
	summary: ['INVALID_SUMMARY', 'invalid', 'The summary is too long.'],
	title: ['INVALID_TITLE', 'invalid', 'The title is missing or too long.'],
	tokenName: ['INVALID_TOKEN_NAME', 'invalid', 'Token names are 1 to 60 characters.'],
	tooMany: ['RATE_LIMITED', 'rate', 'Too many attempts; wait a while.'],
	tooSoon: ['RATE_LIMITED', 'rate', 'Too soon; wait a moment.'],
	topics: ['INVALID_TOPICS', 'invalid', 'One of the topics does not exist, or there are too many.'],
	url: ['INVALID_URL', 'invalid', 'That URL is not valid.'],
};

const BY_STATUS: Record<number, ErrorClass> = {
	400: 'invalid',
	401: 'auth',
	403: 'forbidden',
	404: 'not_found',
	409: 'conflict',
	429: 'rate',
};

export class CliError extends Error {
	constructor(
		readonly code: string,
		readonly cls: ErrorClass,
		message: string,
		readonly status: number | null = null,
	) {
		super(message);
	}

	get exitStatus() {
		return EXIT_STATUS[this.cls];
	}

	toJSON() {
		return { code: this.code, message: this.message, status: this.status };
	}
}

export const usage = (message: string) => new CliError('USAGE', 'usage', message);

export function siteError(key: string | undefined, status: number): CliError {
	const known = key && Object.hasOwn(SITE_ERRORS, key) ? SITE_ERRORS[key as ErrorKey] : undefined;
	if (known) return new CliError(known[0], known[1], known[2], status);
	const cls = BY_STATUS[status] ?? 'internal';
	return new CliError(
		'SITE_ERROR',
		cls,
		key ? `The site answered ${status}: ${key}.` : `The site answered ${status}.`,
		status,
	);
}

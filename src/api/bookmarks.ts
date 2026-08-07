export type Bookmark = {
	id: string;
	url: string;
	title: string;
	tags: string[];
	createdAt: string;
};

export type TagCount = {
	tag: string;
	count: number;
};

export type BookmarkDraft = {
	url: string;
	title?: string;
	tags?: string[];
};

export type BookmarkFilter = {
	tag?: string | null;
	q?: string;
};

export const fetchBookmarks = (filter: BookmarkFilter = {}): Promise<Bookmark[]> => {
	const params = new URLSearchParams();
	if (filter.tag) params.set('tag', filter.tag);
	if (filter.q) params.set('q', filter.q);

	const query = params.toString();

	return requestJson<Bookmark[]>(query ? `${BOOKMARKS_URL}?${query}` : BOOKMARKS_URL);
};

export const fetchTags = (): Promise<TagCount[]> => requestJson<TagCount[]>(TAGS_URL);

export const createBookmark = (draft: BookmarkDraft): Promise<Bookmark> =>
	requestJson<Bookmark>(BOOKMARKS_URL, jsonInit('POST', draft));

export const updateBookmark = (id: string, patch: Partial<BookmarkDraft>): Promise<Bookmark> =>
	requestJson<Bookmark>(`${BOOKMARKS_URL}/${id}`, jsonInit('PATCH', patch));

export const deleteBookmark = async (id: string): Promise<void> => {
	await send(`${BOOKMARKS_URL}/${id}`, { method: 'DELETE' });
};

const BOOKMARKS_URL = '/api/bookmarks';
const TAGS_URL = '/api/bookmarks/tags';

const jsonInit = (method: string, body: unknown): RequestInit => ({
	method,
	headers: { 'Content-Type': 'application/json' },
	body: JSON.stringify(body),
});

const send = async (url: string, init?: RequestInit): Promise<Response> => {
	const response = await fetch(url, init);
	if (!response.ok) throw new Error(await readErrorMessage(response));

	return response;
};

const requestJson = async <T>(url: string, init?: RequestInit): Promise<T> => {
	const response = await send(url, init);

	return (await response.json()) as T;
};

const readErrorMessage = async (response: Response): Promise<string> => {
	try {
		const body = (await response.json()) as { error?: string };

		return body.error ?? `요청 실패 (${response.status})`;
	} catch {
		return `요청 실패 (${response.status})`;
	}
};

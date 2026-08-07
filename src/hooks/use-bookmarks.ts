import { useCallback, useEffect, useState } from 'preact/hooks';
import {
	createBookmark,
	deleteBookmark,
	fetchBookmarks,
	fetchTags,
	type Bookmark,
	type BookmarkDraft,
	type TagCount,
} from '../api/bookmarks.js';

export type RequestStatus = 'loading' | 'ready' | 'error';

export const useBookmarks = (tag: string | null, query: string) => {
	const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
	const [tags, setTags] = useState<TagCount[]>([]);
	const [status, setStatus] = useState<RequestStatus>('loading');
	const [error, setError] = useState<string | null>(null);
	const [reloadToken, setReloadToken] = useState(0);

	useEffect(() => {
		let cancelled = false;

		const load = async () => {
			setStatus('loading');

			try {
				const [nextBookmarks, nextTags] = await Promise.all([
					fetchBookmarks({ tag, q: query }),
					fetchTags(),
				]);
				if (cancelled) return;

				setBookmarks(nextBookmarks);
				setTags(nextTags);
				setError(null);
				setStatus('ready');
			} catch (cause) {
				if (cancelled) return;

				setError(toMessage(cause));
				setStatus('error');
			}
		};

		void load();

		return () => {
			cancelled = true;
		};
	}, [tag, query, reloadToken]);

	const reload = useCallback(() => setReloadToken(token => token + 1), []);

	const add = useCallback(
		async (draft: BookmarkDraft) => {
			try {
				await createBookmark(draft);
				reload();
			} catch (cause) {
				setError(toMessage(cause));
				setStatus('error');
			}
		},
		[reload],
	);

	const remove = useCallback(
		async (id: string) => {
			try {
				await deleteBookmark(id);
				reload();
			} catch (cause) {
				setError(toMessage(cause));
				setStatus('error');
			}
		},
		[reload],
	);

	return { bookmarks, tags, status, error, reload, add, remove };
};

const toMessage = (cause: unknown) => (cause instanceof Error ? cause.message : String(cause));

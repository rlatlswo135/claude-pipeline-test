import { useState } from 'preact/hooks';
import type { Bookmark, BookmarkDraft } from '../api/bookmarks.js';
import type { RequestStatus } from '../hooks/use-bookmarks.js';

type BookmarkListProps = {
	bookmarks: Bookmark[];
	status: RequestStatus;
	error: string | null;
	onAdd: (draft: BookmarkDraft) => void;
	onRemove: (id: string) => void;
};

const BookmarkList = ({ bookmarks, status, error, onAdd, onRemove }: BookmarkListProps) => {
	const [url, setUrl] = useState('');
	const [tags, setTags] = useState('');

	const handleSubmit = (event: Event) => {
		event.preventDefault();

		const trimmed = url.trim();
		if (!trimmed) return;

		onAdd({ url: trimmed, tags: parseTags(tags) });
		setUrl('');
		setTags('');
	};

	return (
		<div class="bookmarks">
			<h2>Bookmarks</h2>
			<form onSubmit={handleSubmit}>
				<input
					type="url"
					placeholder="https://..."
					value={url}
					onInput={event => setUrl(event.currentTarget.value)}
				/>
				<input
					type="text"
					placeholder={TAGS_PLACEHOLDER}
					value={tags}
					onInput={event => setTags(event.currentTarget.value)}
				/>
				<button type="submit">Add</button>
			</form>

			{error && (
				<p class="bookmarks__error" role="alert">
					{error}
				</p>
			)}
			{status === 'loading' && <p class="bookmarks__status">불러오는 중…</p>}
			{status === 'ready' && bookmarks.length === 0 && (
				<p class="bookmarks__status">{EMPTY_MESSAGE}</p>
			)}

			<ul>
				{bookmarks.map(bookmark => (
					<li key={bookmark.id}>
						<a href={bookmark.url} target="_blank" rel="noreferrer">
							{bookmark.title}
						</a>
						<span class="bookmarks__tags">{bookmark.tags.map(formatTag).join(' ')}</span>
						<button type="button" onClick={() => onRemove(bookmark.id)}>
							remove
						</button>
					</li>
				))}
			</ul>
		</div>
	);
};

const TAGS_PLACEHOLDER = '태그 (쉼표로 구분)';
const EMPTY_MESSAGE = '조건에 맞는 북마크가 없습니다';

const parseTags = (value: string) =>
	value
		.split(',')
		.map(tag => tag.trim())
		.filter(Boolean);

const formatTag = (tag: string) => `#${tag}`;

export { BookmarkList };

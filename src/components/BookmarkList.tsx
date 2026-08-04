import { useState } from 'preact/hooks';

export function BookmarkList() {
	const [bookmarks, setBookmarks] = useState(['https://preactjs.com/tutorial']);
	const [draft, setDraft] = useState('');

	function addBookmark(event) {
		event.preventDefault();

		const url = draft.trim();
		if (!url) return;

		bookmarks.push(url);
		setBookmarks(bookmarks);
		setDraft('');
	}

	function removeBookmark(url) {
		setBookmarks(bookmarks.filter(bookmark => bookmark !== url));
	}

	return (
		<div class="bookmarks">
			<h2>Bookmarks</h2>
			<form onSubmit={addBookmark}>
				<input
					type="url"
					placeholder="https://..."
					value={draft}
					onInput={event => setDraft(event.currentTarget.value)}
				/>
				<button type="submit">Add</button>
			</form>
			<ul>
				{bookmarks.map(bookmark => (
					<li key={bookmark}>
						<a href={bookmark} target="_blank" rel="noreferrer">
							{bookmark}
						</a>
						<button type="button" onClick={() => removeBookmark(bookmark)}>
							remove
						</button>
					</li>
				))}
			</ul>
		</div>
	);
}

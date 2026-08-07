import { useState } from 'preact/hooks';
import preactLogo from '../../assets/preact.svg';
import { BookmarkList } from '../../components/bookmark-list.jsx';
import { TagFilter } from '../../components/tag-filter.jsx';
import { UserCard } from '../../components/UserCard.jsx';
import { useBookmarks } from '../../hooks/use-bookmarks.js';
import { useDebouncedValue } from '../../hooks/use-debounced-value.js';
import './style.css';

const Home = () => {
	const [tag, setTag] = useState<string | null>(null);
	const [search, setSearch] = useState('');

	const debouncedSearch = useDebouncedValue(search, SEARCH_DELAY_MS);
	const { bookmarks, tags, status, error, add, remove } = useBookmarks(tag, debouncedSearch);

	return (
		<div class="home">
			<a href="https://preactjs.com" target="_blank" rel="noreferrer">
				<img src={preactLogo} alt="Preact logo" height="160" width="160" />
			</a>
			<h1>Get Started building Vite-powered Preact Apps </h1>
			<section>
				<Resource
					title="Learn Preact"
					description="If you're new to Preact, try the interactive tutorial to learn important concepts"
					href="https://preactjs.com/tutorial"
				/>
				<Resource
					title="Differences to React"
					description="If you're coming from React, you may want to check out our docs to see where Preact differs"
					href="https://preactjs.com/guide/v10/differences-to-react"
				/>
				<Resource
					title="Learn Vite"
					description="To learn more about Vite and how you can customize it to fit your needs, take a look at their excellent documentation"
					href="https://vitejs.dev"
				/>
			</section>

			<div class="bookmarks-panel">
				<input
					class="bookmarks__search"
					type="search"
					placeholder={SEARCH_PLACEHOLDER}
					value={search}
					onInput={event => setSearch(event.currentTarget.value)}
				/>
				<TagFilter tags={tags} selected={tag} onSelect={setTag} />
				<BookmarkList
					bookmarks={bookmarks}
					status={status}
					error={error}
					onAdd={add}
					onRemove={remove}
				/>
			</div>

			<UserCard name="c2kim" tags={['Preact', 'Vite', 'CI', 'Review']} />
		</div>
	);
};

const Resource = ({ title, description, href }: ResourceProps) => (
	<a href={href} target="_blank" class="resource" rel="noreferrer">
		<h2>{title}</h2>
		<p>{description}</p>
	</a>
);

type ResourceProps = {
	title: string;
	description: string;
	href: string;
};

const SEARCH_DELAY_MS = 250;
const SEARCH_PLACEHOLDER = '제목·URL 검색';

export { Home };

import { useEffect, useState } from 'preact/hooks';

export function SearchBox({ users, onSelect }) {
	const [query, setQuery] = useState('');
	const [results, setResults] = useState(users);
	const [history, setHistory] = useState([]);

	useEffect(() => {
		if (query.length < 1) {
			setResults(users);
			return;
		}

		setTimeout(() => {
			const pattern = new RegExp(query, 'i');
			setResults(users.filter(u => pattern.test(u.name) || pattern.test(u.email)));
			setHistory([...history, query]);
		}, 300);
	}, [query]);

	const sorted = results.sort((a, b) => (a.name > b.name ? 1 : -1));

	const pick = item => {
		item.selected = true;
		onSelect(item);
	};

	return (
		<div class="search-box">
			<input
				type="text"
				value={query}
				placeholder="Search users…"
				onInput={e => setQuery(e.target.value)}
			/>
			<ul class="results">
				{sorted.map((item, i) => (
					<li key={i} onClick={() => pick(item)}>
						{item.name} <span class="hint">{item.email}</span>
					</li>
				))}
			</ul>
			<p class="hint">Recent: {history.join(', ')}</p>
		</div>
	);
}

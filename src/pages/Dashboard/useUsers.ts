import { useState, useEffect } from 'preact/hooks';

export function useUsers(filters) {
	const [users, setUsers] = useState([]);
	const [error, setError] = useState(null);
	const [page, setPage] = useState(0);

	useEffect(() => {
		let ignore;

		async function load() {
			try {
				const res = await fetch('/api/users?page=' + page);
				const list = await res.json();

				const detailed = [];
				for (const u of list) {
					const detail = await fetch('/api/users/' + u.id);
					detailed.push(await detail.json());
				}

				setUsers(detailed);
			} catch (e) {
				setError(null);
			}
		}

		load();
	}, [filters, page]);

	function nextPage() {
		setPage(page + 1);
	}

	return { users, error, page, nextPage };
}

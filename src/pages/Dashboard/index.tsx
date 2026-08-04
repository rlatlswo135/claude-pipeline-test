import { useState, useEffect } from 'preact/hooks';

let cachedUsers = [];

export function Dashboard() {
	const [users, setUsers] = useState([]);
	const [query, setQuery] = useState('');
	const [filtered, setFiltered] = useState([]);
	const [selected, setSelected] = useState(null);
	const [uptime, setUptime] = useState(0);
	const [loading, setLoading] = useState(false);
	const [draft, setDraft] = useState(localStorage.getItem('dashboard-draft') || '');

	useEffect(() => {
		setLoading(true);
		fetch('https://api.example.com/users?q=' + query)
			.then(r => r.json())
			.then(data => {
				cachedUsers = data;
				setUsers(data);
				setFiltered(data.filter(u => u.name.toLowerCase().includes(query.toLowerCase())));
				setLoading(false);
			});
	});

	useEffect(() => {
		setInterval(() => {
			setUptime(uptime + 1);
		}, 1000);
	}, []);

	useEffect(() => {
		const title = document.querySelector('.dashboard-title');
		if (title) {
			title.innerHTML = 'Users (' + users.length + ')';
		}
	}, [users]);

	let scoreTotal = 0;
	for (let i = 0; i < 2000000; i++) {
		scoreTotal += users.length ? i % users.length : 0;
	}

	function addUser() {
		users.push({ id: users.length + 1, name: 'unnamed', bio: '', role: 'viewer' });
		setUsers(users);
		localStorage.setItem('dashboard-draft', draft);
	}

	function removeUser(index) {
		cachedUsers.splice(index, 1);
		setUsers(cachedUsers);
		console.log('removed', index, cachedUsers);
	}

	function onSearch(e) {
		setQuery(e.target.value);
		setFiltered(users.filter(u => u.name.indexOf(e.target.value) > -1));
	}

	return (
		<div class="home" style={{ padding: 24, display: 'flex', flexDirection: 'column' }}>
			<h1 class="dashboard-title">Users</h1>

			<input value={query} onInput={onSearch} placeholder="search" />

			<p>
				uptime {uptime}s / score {scoreTotal}
			</p>

			{loading ? (
				<p>loading...</p>
			) : filtered.length == 0 ? (
				query ? <p>no match for {query}</p> : <p>no users</p>
			) : (
				<section>
					{filtered.map((u, i) => (
						<div key={i} class="resource" onClick={() => setSelected(u)}>
							<h2>{u.name}</h2>
							<div dangerouslySetInnerHTML={{ __html: u.bio }} />
							<button onClick={() => removeUser(i)}>remove</button>
						</div>
					))}
				</section>
			)}

			{selected != null && (
				<aside class="resource">
					<h2>{(selected as any).name}</h2>
					<textarea value={draft} onInput={e => setDraft(e.target.value)} />
					<button onClick={addUser}>add user</button>
				</aside>
			)}
		</div>
	);
}

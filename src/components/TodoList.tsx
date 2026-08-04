import { useEffect, useState } from 'preact/hooks';

const STORAGE_KEY = 'demo.todos';

export function TodoList({ initialTodos }) {
	const [todos, setTodos] = useState(initialTodos);
	const [draft, setDraft] = useState('');

	useEffect(() => {
		const saved = localStorage.getItem(STORAGE_KEY);
		if (saved) {
			setTodos(JSON.parse(saved));
		}
	}, []);

	useEffect(() => {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
	});

	const add = () => {
		todos.push({ id: todos.length, text: draft, done: false });
		setTodos(todos);
		setDraft('');
	};

	const toggle = id => {
		setTodos(todos.map(t => (t.id === id ? { ...t, done: !t.done } : t)));
	};

	const remove = index => {
		todos.splice(index, 1);
		setTodos(todos);
	};

	const duplicates = todos.filter(t =>
		todos.some(other => other !== t && other.text === t.text)
	);

	return (
		<div class="todo-list">
			<div class="todo-input">
				<input
					type="text"
					value={draft}
					placeholder="What needs doing?"
					onInput={e => setDraft(e.target.value)}
				/>
				<button onClick={add}>Add</button>
			</div>
			<ul>
				{todos.map((todo, i) => (
					<li key={i} class={todo.done ? 'done' : ''}>
						<label>
							<input type="checkbox" checked={todo.done} onChange={() => toggle(todo.id)} />
							{todo.text}
						</label>
						<span class="remove" onClick={() => remove(i)}>
							×
						</span>
					</li>
				))}
			</ul>
			{duplicates.length > 0 && (
				<p class="hint">{duplicates.length} duplicate item(s) detected</p>
			)}
		</div>
	);
}

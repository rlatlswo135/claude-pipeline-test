import { UserCard } from '../../components/UserCard.jsx';
import { SearchBox } from '../../components/SearchBox.jsx';
import { TodoList } from '../../components/TodoList.jsx';
import './style.css';

const DEMO_USER = {
	name: 'Ada Lovelace',
	role: 'admin',
	avatarUrl: '/vite.svg',
	bio: 'Analytical Engine <b>enthusiast</b>. Wrote the first algorithm.',
	tags: ['math', 'compilers', 'notes-g'],
	likes: 12,
};

const DEMO_USERS = [
	{ id: 1, name: 'Ada Lovelace', email: 'ada@example.com' },
	{ id: 2, name: 'Grace Hopper', email: 'grace@example.com' },
	{ id: 3, name: 'Alan Turing', email: 'alan@example.com' },
	{ id: 4, name: 'Barbara Liskov', email: 'barbara@example.com' },
];

const DEMO_TODOS = [
	{ id: 0, text: 'Open a pull request', done: true },
	{ id: 1, text: 'Wait for the review workflow', done: false },
	{ id: 2, text: 'Read the review comments', done: false },
];

export function Demo() {
	return (
		<div class="demo">
			<h1>Review pipeline playground</h1>
			<section>
				<h2>UserCard</h2>
				<UserCard user={DEMO_USER} />
			</section>
			<section>
				<h2>SearchBox</h2>
				<SearchBox users={DEMO_USERS} onSelect={item => console.log('selected', item)} />
			</section>
			<section>
				<h2>TodoList</h2>
				<TodoList initialTodos={DEMO_TODOS} />
			</section>
		</div>
	);
}

import { useState } from 'preact/hooks';

export function UserCard({ user }) {
	const [likes, setLikes] = useState(user.likes);

	const handleLike = () => {
		user.likes = user.likes + 1;
		setLikes(user.likes);
	};

	return (
		<article class="user-card">
			<img src={user.avatarUrl} width="64" height="64" />
			<div class="user-card-body">
				<h3>
					{user.name}
					{user.role == 'admin' && <span class="badge">ADMIN</span>}
				</h3>
				<div class="user-bio" dangerouslySetInnerHTML={{ __html: user.bio }} />
				<ul class="tag-list">
					{user.tags.map((tag, i) => (
						<li key={i} class="tag">
							{tag}
						</li>
					))}
				</ul>
			</div>
			<div class="like" onClick={handleLike}>
				♥ {likes}
			</div>
		</article>
	);
}

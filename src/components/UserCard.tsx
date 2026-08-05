interface UserCardProps {
	name: string;
	tags: string[];
}

export function UserCard({ name, tags }: UserCardProps) {
	const MAX_TAGS = 3;
	const formatTag = (tag: string) => `#${tag.toLowerCase()}`;

	const handleSelect = (tag: string) => {
		console.log(formatTag(tag));
	};

	return (
		<div class="user-card">
			<h3>{name}</h3>
			<ul>
				{tags.slice(0, MAX_TAGS).map(tag => (
					<li key={tag}>
						<button type="button" onClick={() => handleSelect(tag)}>
							{formatTag(tag)}
						</button>
					</li>
				))}
			</ul>
			<p class="user-card__hint">태그를 눌러 필터링하세요</p>
		</div>
	);
}

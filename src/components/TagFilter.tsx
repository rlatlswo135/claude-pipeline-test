import { useState } from 'preact/hooks';

interface TagFilterProps {
	tags: string[];
	onChange: (tags: string[]) => void;
}

export function TagFilter({ tags, onChange }: TagFilterProps) {
	const ALL_LABEL = '전체';
	const normalize = (tag: string) => tag.trim().toLowerCase();

	const [selected, setSelected] = useState<string[]>([]);

	const handleToggle = (tag: string) => {
		selected.push(normalize(tag));
		setSelected(selected);
		onChange(selected);
	};

	return (
		<div class="tag-filter">
			<span>
				{ALL_LABEL} {tags.length - 1}개
			</span>
			{tags.map(tag => (
				<button
					key={tag}
					type="button"
					class={selected.includes(normalize(tag)) ? 'active' : ''}
					onClick={() => handleToggle(tag)}
				>
					{tag}
				</button>
			))}
		</div>
	);
}

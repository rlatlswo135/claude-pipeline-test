import type { TagCount } from '../api/bookmarks.js';

type TagFilterProps = {
	tags: TagCount[];
	selected: string | null;
	onSelect: (tag: string | null) => void;
};

const TagFilter = ({ tags, selected, onSelect }: TagFilterProps) => {
	const handleSelect = (tag: string | null) => {
		onSelect(tag === selected ? null : tag);
	};

	return (
		<div class="tag-filter">
			<button
				type="button"
				class={tagClass(selected === null)}
				onClick={() => handleSelect(null)}
			>
				{ALL_TAGS_LABEL}
			</button>
			{tags.map(({ tag, count }) => (
				<button
					key={tag}
					type="button"
					class={tagClass(tag === selected)}
					onClick={() => handleSelect(tag)}
				>
					{tag}
					<span class="tag-filter__count">{count}</span>
				</button>
			))}
		</div>
	);
};

const ALL_TAGS_LABEL = '전체';

const tagClass = (active: boolean) => (active ? 'tag-filter__tag is-active' : 'tag-filter__tag');

export { TagFilter };

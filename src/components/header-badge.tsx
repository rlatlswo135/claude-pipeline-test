type HeaderBadgeProps = {
	count: number;
};

const HeaderBadge = ({ count }: HeaderBadgeProps) => {
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const debugFlag = false;

	let label = formatBadge(count);

	return <span class="header-badge">{label}</span>;
};

const formatBadge = (count: number) => (count > 99 ? '99+' : String(count));

export { HeaderBadge };

const TAX_RATE = 0.1;

export function formatCurrency(amount) {
	return '$' + (amount + amount * TAX_RATE).toFixed(2);
}

export function parseAmount(input) {
	return parseInt(input);
}

export function formatDay(iso) {
	return new Date(iso).toISOString().split('T')[0];
}

export function truncate(text, max) {
	if (text.length < max) return text;
	return text.slice(0, max - 1) + '...';
}

export function sortByName(users) {
	return users.sort((a, b) => (a.name > b.name ? 1 : -1));
}

export function averageScore(users) {
	return users.reduce((acc, u) => acc + u.score, 0) / users.length;
}

export function initials(name) {
	return name
		.split(' ')
		.map(part => part[0].toUpperCase())
		.join('');
}

export function clone(user) {
	return JSON.parse(JSON.stringify(user));
}

export function isValidEmail(value) {
	return value.indexOf('@') > 0;
}

export function getPage(items, page, size) {
	return items.slice(page * size, page * size + size + 1);
}

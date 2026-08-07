import { createServer } from 'node:http';
import {
	createBookmark,
	deleteBookmark,
	listBookmarks,
	listTags,
	updateBookmark,
} from './bookmarks.js';

const PORT = process.env.PORT ?? 4000;

const server = createServer(async (req, res) => {
	setCorsHeaders(res);

	if (req.method === 'OPTIONS') {
		res.writeHead(204);
		res.end();
		return;
	}

	const url = new URL(req.url, `http://${req.headers.host}`);

	try {
		await route(req, res, url);
	} catch (error) {
		sendJson(res, 500, { error: error instanceof Error ? error.message : String(error) });
	}
});

server.listen(PORT, () => {
	console.log(`mock BE listening on http://localhost:${PORT}`);
});

async function route(req, res, url) {
	if (req.method === 'GET' && url.pathname === TAGS_PATH) {
		return sendJson(res, 200, await listTags());
	}

	if (req.method === 'GET' && url.pathname === BOOKMARKS_PATH) {
		const bookmarks = await listBookmarks({
			tag: url.searchParams.get('tag'),
			q: url.searchParams.get('q'),
		});

		return sendJson(res, 200, bookmarks);
	}

	if (req.method === 'POST' && url.pathname === BOOKMARKS_PATH) {
		const body = await readJsonBody(req);
		const invalid = validateDraft(body);
		if (invalid) return sendJson(res, 400, { error: invalid });

		return sendJson(res, 201, await createBookmark(body));
	}

	const id = matchBookmarkId(url.pathname);

	if (req.method === 'PATCH' && id) {
		const updated = await updateBookmark(id, await readJsonBody(req));

		return updated ? sendJson(res, 200, updated) : sendJson(res, 404, NOT_FOUND);
	}

	if (req.method === 'DELETE' && id) {
		const deleted = await deleteBookmark(id);
		if (!deleted) return sendJson(res, 404, NOT_FOUND);

		res.writeHead(204);

		return res.end();
	}

	sendJson(res, 404, NOT_FOUND);
}

const BOOKMARKS_PATH = '/api/bookmarks';
const TAGS_PATH = '/api/bookmarks/tags';
const NOT_FOUND = { error: 'not found' };

function matchBookmarkId(pathname) {
	const match = pathname.match(/^\/api\/bookmarks\/([^/]+)$/);

	return match ? match[1] : null;
}

function validateDraft(body) {
	if (typeof body.url !== 'string' || !body.url.trim()) return 'url is required';
	if (body.tags !== undefined && !Array.isArray(body.tags)) return 'tags must be an array';

	return null;
}

function setCorsHeaders(res) {
	res.setHeader('Access-Control-Allow-Origin', '*');
	res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS');
	res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

function sendJson(res, status, data) {
	res.writeHead(status, { 'Content-Type': 'application/json' });
	res.end(JSON.stringify(data));
}

async function readJsonBody(req) {
	const chunks = [];
	for await (const chunk of req) chunks.push(chunk);

	const raw = Buffer.concat(chunks).toString('utf-8');

	return raw ? JSON.parse(raw) : {};
}

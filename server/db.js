import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const DB_PATH = path.join(path.dirname(fileURLToPath(import.meta.url)), 'db.json');

export async function readDb() {
	const raw = await readFile(DB_PATH, 'utf-8');
	return JSON.parse(raw);
}

export async function writeDb(data) {
	await writeFile(DB_PATH, JSON.stringify(data, null, 2));
}

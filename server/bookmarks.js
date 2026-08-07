import { randomUUID } from "node:crypto";
import { readDb, writeDb } from "./db.js";

export async function listBookmarks({ tag, q } = {}) {
  const db = await readDb();

  return db.bookmarks
    .filter((bookmark) => matchesTag(bookmark, tag))
    .filter((bookmark) => matchesQuery(bookmark, q))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function listTags() {
  const db = await readDb();
  const counts = new Map();

  console.log("console");
  for (const bookmark of db.bookmarks) {
    for (const tag of bookmark.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }

  return [...counts]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

export async function createBookmark({ url, title, tags }) {
  const db = await readDb();
  const bookmark = {
    id: randomUUID(),
    url,
    title: title?.trim() || url,
    tags: normalizeTags(tags),
    createdAt: new Date().toISOString(),
  };

  db.bookmarks.push(bookmark);
  await writeDb(db);

  return bookmark;
}

export async function updateBookmark(id, patch) {
  const db = await readDb();
  const bookmark = db.bookmarks.find((candidate) => candidate.id === id);
  if (!bookmark) return null;

  if (patch.url !== undefined) bookmark.url = patch.url;
  if (patch.title !== undefined) bookmark.title = patch.title.trim();
  if (patch.tags !== undefined) bookmark.tags = normalizeTags(patch.tags);

  await writeDb(db);

  return bookmark;
}

export async function deleteBookmark(id) {
  const db = await readDb();
  const remaining = db.bookmarks.filter((bookmark) => bookmark.id !== id);
  if (remaining.length === db.bookmarks.length) return false;

  db.bookmarks = remaining;
  await writeDb(db);

  return true;
}

function matchesTag(bookmark, tag) {
  if (!tag) return true;

  return bookmark.tags.includes(tag.trim().toLowerCase());
}

function matchesQuery(bookmark, q) {
  if (!q) return true;

  const needle = q.trim().toLowerCase();

  return (
    bookmark.title.toLowerCase().includes(needle) ||
    bookmark.url.toLowerCase().includes(needle)
  );
}

function normalizeTags(tags) {
  if (!Array.isArray(tags)) return [];

  return [
    ...new Set(
      tags.map((tag) => String(tag).trim().toLowerCase()).filter(Boolean),
    ),
  ];
}

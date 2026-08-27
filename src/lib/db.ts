import { mkdirSync } from "node:fs";
import path from "node:path";
// Node 22 provides a synchronous SQLite driver without an extra native dependency.
// @ts-expect-error node:sqlite is available in the runtime, while older Node types may not declare it.
import { DatabaseSync } from "node:sqlite";

type Database = { exec(sql: string): void; prepare(sql: string): { all(...values: unknown[]): Record<string, unknown>[]; get(...values: unknown[]): Record<string, unknown> | undefined; run(...values: unknown[]): { changes: number } } };

const dataDir = path.join(process.cwd(), "data");
mkdirSync(dataDir, { recursive: true });
const db = new DatabaseSync(path.join(dataDir, "social.db")) as Database;

db.exec(`PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, name TEXT NOT NULL, handle TEXT NOT NULL UNIQUE, avatar TEXT NOT NULL, bio TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS posts (id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id), caption TEXT NOT NULL, image_url TEXT NOT NULL, location TEXT NOT NULL, created_at TEXT NOT NULL, likes_count INTEGER NOT NULL DEFAULT 0, comments_count INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS follows (follower_id TEXT NOT NULL REFERENCES users(id), following_id TEXT NOT NULL REFERENCES users(id), PRIMARY KEY (follower_id, following_id));
CREATE TABLE IF NOT EXISTS likes (user_id TEXT NOT NULL REFERENCES users(id), post_id TEXT NOT NULL REFERENCES posts(id), PRIMARY KEY (user_id, post_id));
CREATE TABLE IF NOT EXISTS saves (user_id TEXT NOT NULL REFERENCES users(id), post_id TEXT NOT NULL REFERENCES posts(id), PRIMARY KEY (user_id, post_id));
CREATE TABLE IF NOT EXISTS comments (id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id), post_id TEXT NOT NULL REFERENCES posts(id), body TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);`);

const count = db.prepare("SELECT COUNT(*) as count FROM users").get() as { count: number };
if (count.count === 0) {
  const addUser = db.prepare("INSERT INTO users (id, name, handle, avatar, bio) VALUES (?, ?, ?, ?, ?)");
  const users = [
    ["u1", "Mara Sol", "marasol", "https://i.pravatar.cc/120?img=47", "Light, texture, and everyday rituals."],
    ["u2", "Noah Williams", "noahw", "https://i.pravatar.cc/120?img=12", "Making room for the quiet things."],
    ["u3", "Yuki Tanaka", "yukitanaka", "https://i.pravatar.cc/120?img=32", "Tokyo / everywhere. Objects with a story."],
    ["u4", "Ari Lennox", "arilennox", "https://i.pravatar.cc/120?img=44", "Notes from the road."],
    ["u5", "Samira Cole", "samiracole", "https://i.pravatar.cc/120?img=25", "Food, film, and soft mornings."],
  ];
  users.forEach((user) => addUser.run(...user));
  const addPost = db.prepare("INSERT INTO posts (id, user_id, caption, image_url, location, created_at, likes_count, comments_count) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
  addPost.run("p1", "u1", "A small ritual for slower mornings. What are you making space for this week?", "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=85", "Copenhagen, DK", "2026-08-25T08:20:00Z", 1842, 48);
  addPost.run("p2", "u3", "Found this blue hour tucked between two rainy afternoons. The city really does its best work in the in-between.", "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1200&q=85", "Tokyo, JP", "2026-08-24T18:40:00Z", 927, 31);
  addPost.run("p3", "u4", "Postcards from the coast — salt on the lens, sand in every pocket, no complaints.", "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85", "Big Sur, US", "2026-08-23T13:05:00Z", 2314, 72);
  addPost.run("p4", "u5", "The table is ready before the guests. Always. 🍋", "https://images.unsplash.com/photo-1498579397066-22750a3cb424?auto=format&fit=crop&w=1200&q=85", "Palermo, IT", "2026-08-22T11:15:00Z", 1204, 26);
  db.prepare("INSERT INTO follows (follower_id, following_id) VALUES (?, ?), (?, ?), (?, ?)").run("u1", "u3", "u1", "u4", "u1", "u5");
}

export function getFeed(userId = "u1") {
  return db.prepare(`SELECT posts.*, users.name, users.handle, users.avatar, users.bio,
    EXISTS(SELECT 1 FROM likes WHERE likes.post_id = posts.id AND likes.user_id = ?) AS liked,
    EXISTS(SELECT 1 FROM saves WHERE saves.post_id = posts.id AND saves.user_id = ?) AS saved,
    EXISTS(SELECT 1 FROM follows WHERE follows.following_id = posts.user_id AND follows.follower_id = ?) AS following
    FROM posts JOIN users ON users.id = posts.user_id ORDER BY posts.created_at DESC`).all(userId, userId, userId);
}

export function getSuggested(userId = "u1") { return db.prepare(`SELECT users.*, EXISTS(SELECT 1 FROM follows WHERE following_id = users.id AND follower_id = ?) AS following FROM users WHERE id != ? ORDER BY name LIMIT 4`).all(userId, userId); }
export function toggleRelation(table: "likes" | "saves" | "follows", userId: string, targetId: string) {
  const column = table === "follows" ? "following_id" : "post_id";
  const exists = db.prepare(`SELECT 1 FROM ${table} WHERE user_id = ? AND ${column} = ?`).get(userId, targetId);
  if (exists) db.prepare(`DELETE FROM ${table} WHERE user_id = ? AND ${column} = ?`).run(userId, targetId);
  else db.prepare(`INSERT INTO ${table} (user_id, ${column}) VALUES (?, ?)`).run(userId, targetId);
  if (table === "likes") db.prepare("UPDATE posts SET likes_count = (SELECT COUNT(*) FROM likes WHERE post_id = ?) WHERE id = ?").run(targetId, targetId);
}
export function addComment(postId: string, body: string, userId = "u1") { db.prepare("INSERT INTO comments (id, user_id, post_id, body) VALUES (?, ?, ?, ?)").run(`c-${Date.now()}`, userId, postId, body); db.prepare("UPDATE posts SET comments_count = comments_count + 1 WHERE id = ?").run(postId); }

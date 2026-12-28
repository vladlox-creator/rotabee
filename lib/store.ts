import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

// Local test mode: when a service has no API key, what it would have sent is saved here instead,
// and the /inbox page shows it.
// ponytail: one JSON file per kind on local disk; a hosted site needs a real database (e.g. Postgres) instead.

export type Kind = 'subscriptions' | 'messages' | 'bookings' | 'trials';
export type Entry = { id: string; at: string } & Record<string, string>;

const DIR = path.join(process.cwd(), '.data');
const file = (kind: Kind) => path.join(DIR, `${kind}.json`);

export async function readEntries(kind: Kind): Promise<Entry[]> {
  try {
    return JSON.parse(await readFile(file(kind), 'utf-8'));
  } catch {
    return [];
  }
}

export async function addEntry(kind: Kind, data: Record<string, string>) {
  const entries = await readEntries(kind);
  const entry = { id: crypto.randomUUID(), at: new Date().toISOString(), ...data };
  await mkdir(DIR, { recursive: true });
  await writeFile(file(kind), JSON.stringify([entry, ...entries], null, 2));
  return entry;
}

export async function clearEntries() {
  await mkdir(DIR, { recursive: true });
  await Promise.all((['subscriptions', 'messages', 'bookings', 'trials'] as Kind[]).map((k) => writeFile(file(k), '[]')));
}

// Opt-in, so any host that doesn't set it keeps /inbox and the test checkout closed
export const LOCAL_MODE = process.env.ROTABEE_LOCAL === '1';

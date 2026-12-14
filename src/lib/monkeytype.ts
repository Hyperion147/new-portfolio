import "server-only";

export interface PersonalBestEntry {
  acc: number;
  consistency: number;
  raw: number;
  wpm: number;
}

export interface MonkeyProfile {
  isPremium: boolean;
  typingStats: {
    completedTests: number;
    timeTyping: number;
  };
  personalBests: {
    time: Record<string, PersonalBestEntry[]>;
    words: Record<string, PersonalBestEntry[]>;
  };
}

function sanitizeEntries(entries: unknown): PersonalBestEntry[] {
  if (!Array.isArray(entries)) return [];
  return entries
    .filter(
      (entry): entry is PersonalBestEntry =>
        typeof entry === "object" &&
        entry !== null &&
        Number.isFinite(entry.wpm) &&
        Number.isFinite(entry.acc) &&
        Number.isFinite(entry.raw) &&
        Number.isFinite(entry.consistency),
    )
    .map(({ acc, consistency, raw, wpm }) => ({ acc, consistency, raw, wpm }));
}

export const monkeyUser = process.env.MONKEY_USER;

export async function getMonkeyProfile(): Promise<MonkeyProfile | null> {
  const api = process.env.MONKEY_API;
  const key = process.env.MONKEY_KEY;

  if (!api || !monkeyUser || !key) {
    return null;
  }

  try {
    const res = await fetch(
      `${api.replace(/\/$/, "")}/users/${encodeURIComponent(monkeyUser)}/profile`,
      {
        headers: {
          Authorization: `ApeKey ${key}`,
        },
        next: { revalidate: 3600 },
      },
    );

    if (!res.ok) {
      return null;
    }

    const { data } = await res.json();
    const stats = data?.typingStats;
    if (!Number.isFinite(stats?.completedTests) || !Number.isFinite(stats?.timeTyping)) {
      return null;
    }

    return {
      isPremium: Boolean(data?.isPremium),
      typingStats: {
        completedTests: stats.completedTests,
        timeTyping: stats.timeTyping,
      },
      personalBests: {
        time: {
          "15": sanitizeEntries(data?.personalBests?.time?.["15"]),
          "60": sanitizeEntries(data?.personalBests?.time?.["60"]),
        },
        words: {
          "10": sanitizeEntries(data?.personalBests?.words?.["10"]),
        },
      },
    };
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------
// GitHub REST API integration.
// Uses unauthenticated requests by default (60 req/hr per IP, plenty for a
// portfolio site with ISR caching). To raise the rate limit, set
// GITHUB_TOKEN in your environment and it will be picked up automatically.
// ---------------------------------------------------------------------------

import { profile } from "./data";

const GITHUB_API = "https://api.github.com";

function authHeaders(): HeadersInit {
  const token = process.env.GITHUB_TOKEN;
  return {
    Accept: "application/vnd.github+json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

export type GithubUser = {
  login: string;
  name: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  avatar_url: string;
  html_url: string;
};

export type GithubRepo = {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
  fork: boolean;
};

export async function getGithubUser(): Promise<GithubUser | null> {
  try {
    const res = await fetch(`${GITHUB_API}/users/${profile.githubUsername}`, {
      headers: authHeaders(),
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    return (await res.json()) as GithubUser;
  } catch {
    return null;
  }
}

export async function getGithubRepos(): Promise<GithubRepo[]> {
  try {
    const res = await fetch(
      `${GITHUB_API}/users/${profile.githubUsername}/repos?sort=updated&per_page=100`,
      { headers: authHeaders(), next: { revalidate: 3600 } }
    );
    if (!res.ok) return [];
    const repos = (await res.json()) as GithubRepo[];
    return repos.filter((r) => !r.fork).sort((a, b) => b.stargazers_count - a.stargazers_count);
  } catch {
    return [];
  }
}

export function getLanguageBreakdown(repos: GithubRepo[]) {
  const counts: Record<string, number> = {};
  for (const repo of repos) {
    if (!repo.language) continue;
    counts[repo.language] = (counts[repo.language] ?? 0) + 1;
  }
  return Object.entries(counts)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
}

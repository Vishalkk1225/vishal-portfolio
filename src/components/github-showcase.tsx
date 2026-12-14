import { Star, GitFork, Users, FolderGit2 } from "lucide-react";
import SectionHeading from "./section-heading";
import Reveal from "./reveal";
import GithubLanguageChart from "./github-language-chart";
import { getGithubUser, getGithubRepos, getLanguageBreakdown } from "@/lib/github";
import { profile } from "@/lib/data";

export default async function GithubShowcase() {
  const [user, repos] = await Promise.all([getGithubUser(), getGithubRepos()]);
  const languages = getLanguageBreakdown(repos);
  const topRepos = repos.slice(0, 4);

  return (
    <section id="github" className="section">
      <div className="section-inner">
        <SectionHeading
          eyebrow="09 · GitHub"
          title="Live from the source"
          description="Pulled straight from the GitHub REST API on each build — no hand-maintained numbers to go stale."
        />

        <div className="grid gap-5 sm:grid-cols-4">
          {[
            { icon: FolderGit2, value: user?.public_repos ?? "—", label: "Public Repos" },
            { icon: Users, value: user?.followers ?? "—", label: "Followers" },
            { icon: Star, value: repos.reduce((sum, r) => sum + r.stargazers_count, 0), label: "Total Stars" },
            { icon: GitFork, value: repos.reduce((sum, r) => sum + r.forks_count, 0), label: "Total Forks" },
          ].map((s) => (
            <div key={s.label} className="glass rounded-2xl p-5">
              <s.icon size={16} className="mb-2 text-aurora-cyan" />
              <p className="font-display text-2xl font-semibold text-text">{s.value}</p>
              <p className="text-xs text-text-muted">{s.label}</p>
            </div>
          ))}
        </div>

        <Reveal className="glass mt-6 rounded-2xl p-6" delay={0.1}>
          <p className="mb-4 text-xs font-medium uppercase tracking-wide text-text-faint">Contribution Activity</p>
          <div className="overflow-x-auto">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://ghchart.rshah.org/35E6C8/${profile.githubUsername}`}
              alt={`${profile.name} GitHub contribution graph`}
              className="min-w-[640px] w-full"
              loading="lazy"
            />
          </div>
        </Reveal>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <Reveal delay={0.15}>
            <div className="grid gap-4 sm:grid-cols-2">
              {topRepos.length === 0 && (
                <p className="text-sm text-text-muted">Repositories will appear here once public repos are available.</p>
              )}
              {topRepos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass block rounded-2xl p-5 transition-transform hover:-translate-y-1"
                >
                  <p className="font-display text-sm font-semibold text-text">{repo.name}</p>
                  <p className="mt-1.5 line-clamp-2 text-xs text-text-muted">
                    {repo.description ?? "No description provided."}
                  </p>
                  <div className="mt-3 flex items-center gap-4 text-xs text-text-faint">
                    {repo.language && <span>{repo.language}</span>}
                    <span className="flex items-center gap-1">
                      <Star size={11} /> {repo.stargazers_count}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork size={11} /> {repo.forks_count}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="glass h-full rounded-2xl p-6">
              <p className="mb-4 text-xs font-medium uppercase tracking-wide text-text-faint">Language Mix</p>
              <GithubLanguageChart data={languages} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

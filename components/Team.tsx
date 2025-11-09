"use client";

import { useEffect, useState } from "react";

interface TeamMember {
  id: number;
  login: string;
  name: string | null;
  bio: string | null;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
  location: string | null;
  company: string | null;
  blog: string | null;
  twitter_username: string | null;
}

export default function Team() {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // GitHub usernames to fetch - you can modify this list
  const githubUsernames = [
    "zonggonau", // Main developer
    "janzenfaidiban", // GitHub mascot (example)
    "ellyansek18", // Linux creator (example)
    // Add more team member GitHub usernames here
  ];

  useEffect(() => {
    const fetchTeamMembers = async () => {
      try {
        setLoading(true);
        const members: TeamMember[] = [];

        for (const username of githubUsernames) {
          const response = await fetch(`https://api.github.com/users/${username}`);
          if (response.ok) {
            const data = await response.json();
            members.push(data);
          }
        }

        setTeamMembers(members);
      } catch (err) {
        setError("Failed to fetch team members from GitHub");
        console.error("Error fetching team members:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTeamMembers();
  }, []);

  if (loading) {
    return (
      <section className="relative mx-auto max-w-6xl px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-sky-600 via-cyan-500 to-sky-600 animate-gradient">
            Tim Kami
          </h2>
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-600"></div>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="relative mx-auto max-w-6xl px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-sky-600 via-cyan-500 to-sky-600 animate-gradient">
            Tim Kami
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400">{error}</p>
        </div>
      </section>
    );
  }

  if (teamMembers.length === 0) {
    return (
      <section className="relative mx-auto max-w-6xl px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-sky-600 via-cyan-500 to-sky-600 animate-gradient">
            Tim Kami
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400">No team members found.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="relative mx-auto max-w-6xl px-4 py-20">
      {/* Section Background */}
      <div className="absolute inset-0 -z-10" aria-hidden>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-gradient-to-br from-sky-400/10 to-cyan-300/10 blur-3xl" />
      </div>

      <div className="text-center mb-16 animate-fade-in-down">
        <h2 className="text-3xl md:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-sky-600 via-cyan-500 to-sky-600 animate-gradient">
          Tim Kami
        </h2>
        <p className="text-zinc-600 dark:text-zinc-400 text-lg max-w-2xl mx-auto">
          Tim developer profesional yang berdedikasi untuk memajukan digitalisasi pemerintahan di Papua
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 stagger-children">
        {teamMembers.map((member, index) => (
          <div
            key={member.id}
            className="group relative rounded-3xl glass-card dark:glass-card-dark p-8 hover:scale-105 hover:shadow-2xl hover:shadow-sky-500/20 dark:hover:shadow-sky-500/10 transition-all duration-500 overflow-hidden animate-fade-in-up"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-sky-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative">
              {/* Avatar */}
              <div className="relative mb-6 group-hover:scale-110 transition-transform duration-500">
                <img
                  src={member.avatar_url}
                  alt={`${member.name || member.login}'s avatar`}
                  className="w-24 h-24 rounded-2xl mx-auto shadow-xl shadow-sky-500/30 group-hover:shadow-2xl group-hover:shadow-sky-500/50 transition-all duration-500"
                />
                <div className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full bg-gradient-to-br from-sky-500 to-cyan-400 flex items-center justify-center shadow-lg">
                  <svg className="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>

              {/* Name and Username */}
              <h3 className="font-bold text-xl mb-1 text-zinc-900 dark:text-zinc-100 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors text-center">
                {member.name || member.login}
              </h3>
              <p className="text-sm text-sky-600 dark:text-sky-400 mb-3 text-center">
                @{member.login}
              </p>

              {/* Bio */}
              {member.bio && (
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4 text-center leading-relaxed">
                  {member.bio}
                </p>
              )}

              {/* Stats */}
              <div className="grid grid-cols-3 gap-2 mb-4 text-center">
                <div className="glass dark:glass-dark rounded-xl p-2">
                  <p className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-cyan-500">
                    {member.public_repos}
                  </p>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400">Repos</p>
                </div>
                <div className="glass dark:glass-dark rounded-xl p-2">
                  <p className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-cyan-500">
                    {member.followers}
                  </p>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400">Followers</p>
                </div>
                <div className="glass dark:glass-dark rounded-xl p-2">
                  <p className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-cyan-500">
                    {member.following}
                  </p>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400">Following</p>
                </div>
              </div>

              {/* Additional Info */}
              {(member.location || member.company) && (
                <div className="space-y-1 mb-4">
                  {member.location && (
                    <div className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span>{member.location}</span>
                    </div>
                  )}
                  {member.company && (
                    <div className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                      <span>{member.company}</span>
                    </div>
                  )}
                </div>
              )}

              {/* GitHub Profile Link */}
              <div className="text-center">
                <a
                  href={member.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs text-sky-600 dark:text-sky-400 hover:text-sky-700 dark:hover:text-sky-300 font-medium group/link"
                >
                  <span>Lihat Profil GitHub</span>
                  <svg className="h-4 w-4 group-hover/link:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

"use client";

import { useEffect, useState } from "react";
import SkillGraph from "@/components/SkillGraph";

type Developer = {
  name: string;
  role: string;
};

type DeveloperDetails = Developer & {
  skills: string[];
  projects: string[];
  technologies: string[];
};

type Connection = {
  developer: string;
  skill: string;
  project: string;
  technology: string;
};

export default function Home() {
  const [developers, setDevelopers] = useState<Developer[]>([]);
  const [selected, setSelected] = useState<DeveloperDetails | null>(null);
  const [connections, setConnections] = useState<Connection[]>([]);
  const [loading, setLoading] = useState(true);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDevelopers() {
      try {
        const response = await fetch("/api/developers");

        if (!response.ok) {
          throw new Error("Failed to load developers");
        }

        const data = await response.json();
        setDevelopers(data);
      } catch (error) {
        console.error(error);
        setError("Unable to load developers.");
      } finally {
        setLoading(false);
      }
    }

    loadDevelopers();
  }, []);

  async function selectDeveloper(name: string) {
    setDetailsLoading(true);
    setError("");

    try {
      const [detailsResponse, graphResponse] = await Promise.all([
        fetch(`/api/developers/${encodeURIComponent(name)}`),
        fetch(`/api/graph/${encodeURIComponent(name)}`),
      ]);

      if (!detailsResponse.ok || !graphResponse.ok) {
        throw new Error("Failed to load developer");
      }

      const details = await detailsResponse.json();
      const graph = await graphResponse.json();

      setSelected(details);
      setConnections(graph);
    } catch (error) {
      console.error(error);
      setError("Unable to load developer details.");
      setSelected(null);
      setConnections([]);
    } finally {
      setDetailsLoading(false);
    }
  }

  function closeProfile() {
    setSelected(null);
    setConnections([]);
    setError("");
  }

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero */}
      <section className="border-b bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-600">
              Graph-powered developer explorer
            </p>

            <h1 className="text-5xl font-bold tracking-tight text-slate-900">
              SkillGraph
            </h1>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              Explore the relationships between developers, skills,
              projects and technologies using a connected knowledge graph.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6 py-12">
        {/* Developers */}
        <section>
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                Developers
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Select a developer to explore their graph.
              </p>
            </div>

            {!loading && (
              <span className="rounded-full bg-slate-200 px-3 py-1 text-sm font-medium text-slate-700">
                {developers.length} developers
              </span>
            )}
          </div>

          {loading && (
            <div className="mt-6 rounded-xl border bg-white p-8 text-center">
              <p className="text-slate-500">
                Loading developers...
              </p>
            </div>
          )}

          {error && !selected && (
            <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          )}

          {!loading && !error && (
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {developers.map((developer) => (
                <button
                  key={developer.name}
                  onClick={() => selectDeveloper(developer.name)}
                  className="group cursor-pointer rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900 text-lg font-bold text-white">
                      {developer.name.charAt(0)}
                    </div>

                    <span className="text-xl text-slate-300 transition group-hover:text-blue-500">
                      →
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-slate-900">
                    {developer.name}
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    {developer.role}
                  </p>

                  <p className="mt-5 text-sm font-medium text-blue-600">
                    Explore profile
                  </p>
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Loading profile */}
        {detailsLoading && (
          <section className="mt-10 rounded-2xl border bg-white p-10 text-center shadow-sm">
            <p className="font-medium text-slate-700">
              Exploring the graph...
            </p>

            <p className="mt-1 text-sm text-slate-500">
              Loading developer relationships
            </p>
          </section>
        )}

        {/* Developer details */}
        {selected && !detailsLoading && (
          <section className="mt-12">
            <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
              {/* Profile header */}
              <div className="flex items-center justify-between border-b p-6 sm:p-8">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-slate-900 text-xl font-bold text-white">
                    {selected.name.charAt(0)}
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">
                      {selected.name}
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                      {selected.role}
                    </p>
                  </div>
                </div>

                <button
                  onClick={closeProfile}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
                >
                  Close
                </button>
              </div>

              {/* Details */}
              <div className="grid gap-8 p-6 sm:p-8 md:grid-cols-3">
                {/* Skills */}
                <div>
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-blue-600" />

                    <h3 className="font-semibold text-slate-900">
                      Skills
                    </h3>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {selected.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Projects */}
                <div>
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-600" />

                    <h3 className="font-semibold text-slate-900">
                      Projects
                    </h3>
                  </div>

                  <div className="mt-4 space-y-2">
                    {selected.projects.map((project) => (
                      <div
                        key={project}
                        className="rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-700"
                      >
                        {project}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technologies */}
                <div>
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-purple-600" />

                    <h3 className="font-semibold text-slate-900">
                      Technologies
                    </h3>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {selected.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full bg-purple-50 px-3 py-1.5 text-sm font-medium text-purple-700"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Graph */}
            {connections.length > 0 && (
              <section className="mt-10">
                <div className="mb-5">
                  <h2 className="text-2xl font-bold text-slate-900">
                    Knowledge Graph
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Follow the relationships from developer → skill →
                    project → technology.
                  </p>
                </div>

                {/* Legend */}
                <div className="mb-4 flex flex-wrap gap-4 rounded-xl border bg-white px-5 py-4 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-gray-900" />
                    <span>Developer</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-blue-600" />
                    <span>Skill</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-green-600" />
                    <span>Project</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-purple-600" />
                    <span>Technology</span>
                  </div>
                </div>

                <SkillGraph connections={connections} />
              </section>
            )}
          </section>
        )}
      </div>
    </main>
  );
}
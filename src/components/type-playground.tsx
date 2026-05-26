"use client";

import { useMemo, useState } from "react";
import {
  sandboxTopics,
  topicStats,
  type TopicId,
  type TopicLevel,
  type TopicStatus,
} from "@/lib/type-sandbox";

const statusLabels: Record<TopicStatus, string> = {
  ready: "готово",
  draft: "черновик",
  next: "дальше",
};

const levelLabels: Record<TopicLevel, string> = {
  base: "база",
  practice: "практика",
  deep: "глубже",
};

export function TypePlayground() {
  const [activeTopicId, setActiveTopicId] = useState<TopicId>("objects");

  const activeTopic = useMemo(
    () =>
      sandboxTopics.find((topic) => topic.id === activeTopicId) ??
      sandboxTopics[0],
    [activeTopicId],
  );

  return (
    <section className="grid gap-5 lg:grid-cols-[280px_minmax(0,1fr)]">
      <aside className="border border-zinc-200 bg-white p-4 shadow-sm">
        <div className="grid grid-cols-3 gap-2 text-center">
          {Object.entries(topicStats).map(([status, count]) => (
            <div
              className="border border-zinc-200 bg-zinc-50 px-2 py-3"
              key={status}
            >
              <div className="text-2xl font-semibold text-zinc-950">
                {count}
              </div>
              <div className="mt-1 text-xs uppercase tracking-wide text-zinc-500">
                {statusLabels[status as TopicStatus]}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-col gap-2" role="tablist">
          {sandboxTopics.map((topic) => {
            const isActive = topic.id === activeTopicId;

            return (
              <button
                aria-selected={isActive}
                className={[
                  "border px-3 py-3 text-left transition",
                  isActive
                    ? "border-zinc-950 bg-zinc-950 text-white"
                    : "border-zinc-200 bg-white text-zinc-700 hover:border-cyan-500 hover:text-zinc-950",
                ].join(" ")}
                key={topic.id}
                onClick={() => setActiveTopicId(topic.id)}
                role="tab"
                type="button"
              >
                <span className="block text-sm font-semibold">
                  {topic.title}
                </span>
                <span className="mt-1 block text-xs opacity-75">
                  {levelLabels[topic.level]} / {statusLabels[topic.status]}
                </span>
              </button>
            );
          })}
        </div>
      </aside>

      <article className="min-w-0 border border-zinc-200 bg-white shadow-sm">
        <div className="border-b border-zinc-200 p-5">
          <div className="flex flex-wrap items-center gap-2">
            {activeTopic.tags.map((tag) => (
              <span
                className="border border-cyan-200 bg-cyan-50 px-2.5 py-1 text-xs font-medium text-cyan-900"
                key={tag}
              >
                {tag}
              </span>
            ))}
          </div>
          <h2 className="mt-4 text-2xl font-semibold text-zinc-950">
            {activeTopic.title}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-600">
            {activeTopic.summary}
          </p>
        </div>

        <div className="grid gap-0 lg:grid-cols-[minmax(0,1.15fr)_minmax(260px,0.85fr)]">
          <pre className="min-h-[420px] overflow-x-auto bg-zinc-950 p-5 text-sm leading-6 text-zinc-100">
            <code>{activeTopic.code}</code>
          </pre>

          <div className="border-t border-zinc-200 p-5 lg:border-l lg:border-t-0">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-500">
              Type checks
            </h3>
            <ul className="mt-4 space-y-3">
              {activeTopic.checks.map((check) => (
                <li
                  className="border-l-2 border-emerald-500 bg-emerald-50 px-3 py-2 text-sm leading-6 text-emerald-950"
                  key={check}
                >
                  {check}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </section>
  );
}

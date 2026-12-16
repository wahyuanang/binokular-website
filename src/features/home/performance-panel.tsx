"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import {
  SentimentTrendChart,
  SocialNetworkGraph,
  TopicWordCloud,
} from "./performance-visualizations";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type PerformanceCopy = {
  newsTitle: string;
  mediaTitle: string;
  newsOption: string;
  mediaOption: string;
  filterLabel: string;
  topicLabel: string;
  newsTopics: { value: string; label: string }[];
  mediaTopics: { value: string; label: string }[];
  newsChart: string;
  mediaChart: string;
  wordCloud: string;
  networkChart: string;
  positive: string;
  neutral: string;
  negative: string;
  summaryTitle: string;
  newsSummary: string;
  mediaSummary: string;
  topicSummaries: Record<string, string>;
  eyebrow: string;
  sectionTitle: string;
  description: string;
};

export function PerformancePanel({ copy }: { copy: PerformanceCopy }) {
  const [type, setType] = useState<"news" | "media">("news");
  const [topic, setTopic] = useState(copy.newsTopics[0]?.value ?? "");
  const isMedia = type === "media";
  const topics = isMedia ? copy.mediaTopics : copy.newsTopics;
  const selectedTopic =
    topics.find((item) => item.value === topic)?.label ??
    topics[0]?.label ??
    "";

  const changeType = (nextType: "news" | "media") => {
    setType(nextType);
    setTopic(
      (nextType === "news" ? copy.newsTopics : copy.mediaTopics)[0]?.value ??
        "",
    );
  };

  return (
    <article className="rounded-3xl border border-[#f1a4a8] bg-white p-5 sm:p-8 lg:p-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h3 className="font-heading text-xl font-semibold sm:text-3xl">
          {isMedia ? copy.mediaTitle : copy.newsTitle}
        </h3>
        <div className="flex w-full min-w-0 flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
          <div
            className="inline-flex w-full rounded-xl bg-surface-muted sm:w-auto p-1"
            role="group"
            aria-label={copy.filterLabel}
          >
            <button
              type="button"
              onClick={() => changeType("news")}
              aria-pressed={!isMedia}
              className={`min-h-11 flex-1 rounded-[10px] px-3 py-2 sm:min-h-0 sm:flex-none sm:px-4 text-xs font-medium ${!isMedia ? "bg-primary text-white" : "text-[#404040]"}`}
            >
              {copy.newsOption}
            </button>
            <button
              type="button"
              onClick={() => changeType("media")}
              aria-pressed={isMedia}
              className={`min-h-11 flex-1 rounded-[10px] px-3 py-2 sm:min-h-0 sm:flex-none sm:px-4 text-xs font-medium ${isMedia ? "bg-primary text-white" : "text-[#404040]"}`}
            >
              {copy.mediaOption}
            </button>
          </div>
          <Select value={topic} onValueChange={setTopic}>
            <SelectTrigger
              className="h-10 w-full rounded-lg border-[#e2e2e4] px-3 text-xs sm:w-56"
              aria-label={copy.topicLabel}
            >
              <SelectValue placeholder={copy.topicLabel} />
            </SelectTrigger>
            <SelectContent>
              {topics.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid min-w-0 gap-4 lg:grid-cols-2 [&>*]:min-w-0">
        <SentimentTrendChart
          title={`${isMedia ? copy.mediaChart : copy.newsChart} | ${selectedTopic}`}
          topic={topic}
          positiveLabel={copy.positive}
          neutralLabel={copy.neutral}
          negativeLabel={copy.negative}
        />

        {isMedia ? (
          <SocialNetworkGraph title={copy.networkChart} topic={topic} />
        ) : (
          <TopicWordCloud topic={topic} title={copy.wordCloud} />
        )}
      </div>

      <div className="mt-4 flex gap-3 rounded-2xl bg-[#fff2f3] p-4 sm:p-5">
        <Sparkles
          className="mt-0.5 size-5 shrink-0 text-primary"
          aria-hidden="true"
        />
        <div>
          <p className="text-sm font-semibold text-primary">
            {copy.summaryTitle}
          </p>
          <p className="mt-1 text-xs leading-6 text-muted-foreground sm:text-sm">
            {copy.topicSummaries[topic] ?? (isMedia ? copy.mediaSummary : copy.newsSummary)}
          </p>
        </div>
      </div>
    </article>
  );
}

"use client";

import Image from "next/image";
import { useState } from "react";
import { Sparkles } from "lucide-react";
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
  positive: string;
  neutral: string;
  negative: string;
  summaryTitle: string;
  newsSummary: string;
  mediaSummary: string;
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
        <h3 className="font-heading text-2xl font-semibold sm:text-3xl">
          {isMedia ? copy.mediaTitle : copy.newsTitle}
        </h3>
        <div className="flex flex-wrap items-center gap-3">
          <div
            className="inline-flex rounded-xl bg-surface-muted p-1"
            role="group"
            aria-label={copy.filterLabel}
          >
            <button
              type="button"
              onClick={() => changeType("news")}
              aria-pressed={!isMedia}
              className={`rounded-[10px] px-4 py-2 text-xs font-medium ${!isMedia ? "bg-primary text-white" : "text-[#404040]"}`}
            >
              {copy.newsOption}
            </button>
            <button
              type="button"
              onClick={() => changeType("media")}
              aria-pressed={isMedia}
              className={`rounded-[10px] px-4 py-2 text-xs font-medium ${isMedia ? "bg-primary text-white" : "text-[#404040]"}`}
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

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl bg-surface-muted p-5 shadow-[0_4px_18px_-12px_rgba(22,21,24,.28)]">
          <h4 className="mb-4 text-sm font-bold text-[#260b09]">
            {isMedia ? copy.mediaChart : copy.newsChart} | {selectedTopic}
          </h4>
          <div className="flex items-center gap-3">
            <div
              className="flex h-[158px] flex-col justify-between text-[10px] text-content-subtle"
              aria-hidden="true"
            >
              <span>100</span>
              <span>20</span>
              <span>10</span>
              <span>0</span>
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex h-[140px] items-center border-b border-palette-grey-light bg-[linear-gradient(to_bottom,transparent_24%,#e7e7e7_24%,#e7e7e7_calc(24%+1px),transparent_calc(24%+1px),transparent_49%,#e7e7e7_49%,#e7e7e7_calc(49%+1px),transparent_calc(49%+1px),transparent_74%,#e7e7e7_74%,#e7e7e7_calc(74%+1px),transparent_calc(74%+1px))]">
                <Image
                  src="/images/elements/sentiment-chart.svg"
                  alt=""
                  width={314}
                  height={88}
                  className="h-[88px] w-[314px] shrink-0"
                />
              </div>
              <div className="mt-2 flex justify-between text-[10px] text-content-subtle">
                {["Nov-1", "Nov-2", "Nov-3", "Nov-4", "Nov-5", "Nov-6"].map(
                  (day) => (
                    <span key={day}>{day}</span>
                  ),
                )}
              </div>
            </div>
          </div>
          <div className="mt-5 flex justify-center gap-4 text-[10px] font-medium text-[#260b09]">
            <span className="flex items-center gap-1">
              <i className="size-3 rounded-sm bg-[#3478c8]" />
              {copy.positive}
            </span>
            <span className="flex items-center gap-1">
              <i className="size-3 rounded-sm bg-content-faint" />
              {copy.neutral}
            </span>
            <span className="flex items-center gap-1">
              <i className="size-3 rounded-sm bg-primary" />
              {copy.negative}
            </span>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow-[0_4px_18px_-12px_rgba(22,21,24,.28)]">
          <h4 className="mb-4 text-sm font-bold text-[#260b09]">
            {copy.wordCloud}
          </h4>
          <div className="relative h-[195px] w-full overflow-hidden rounded-lg">
            <Image
              src="/images/home/word-cloud.webp"
              alt=""
              width={1898}
              height={3756}
              quality={90}
              className="absolute left-[-73.28%] top-[-651.19%] h-[792.78%] max-w-none w-[204.84%]"
            />
          </div>
        </div>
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
            {isMedia ? copy.mediaSummary : copy.newsSummary}
          </p>
        </div>
      </div>
    </article>
  );
}

"use client";

import dynamic from "next/dynamic";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useMemo, useRef, useState } from "react";
import type {ForceGraphMethods} from "react-force-graph-2d";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const ForceGraph2D = dynamic(() => import("react-force-graph-2d"), {
  ssr: false,
  loading: () => <div className="h-[220px] animate-pulse rounded-xl bg-surface-muted" />,
});

const sentimentColors = {
  positive: "#397bd1",
  neutral: "#9a9ca2",
  negative: "#bd2d35",
};

const newsCloudWords: Record<string, {text: string; value: number}[]> = {
  newsPolitics: [
    {text: "pemerintah", value: 54}, {text: "kebijakan", value: 46}, {text: "masyarakat", value: 39},
    {text: "presiden", value: 36}, {text: "daerah", value: 32}, {text: "menteri", value: 29},
    {text: "DPR", value: 27}, {text: "program", value: 25}, {text: "publik", value: 22},
    {text: "nasional", value: 21}, {text: "dukungan", value: 18}, {text: "regulasi", value: 17},
    {text: "perubahan", value: 16}, {text: "layanan", value: 15}, {text: "Indonesia", value: 13},
  ],
  newsEconomy: [
    {text: "ekonomi", value: 54}, {text: "investasi", value: 46}, {text: "pasar", value: 39},
    {text: "bisnis", value: 36}, {text: "rupiah", value: 32}, {text: "ekspor", value: 29},
    {text: "UMKM", value: 27}, {text: "harga", value: 25}, {text: "industri", value: 22},
    {text: "saham", value: 21}, {text: "energi", value: 18}, {text: "perusahaan", value: 17},
    {text: "perdagangan", value: 16}, {text: "pertumbuhan", value: 15}, {text: "bank", value: 13},
  ],
  newsTechnology: [
    {text: "teknologi", value: 54}, {text: "digital", value: 46}, {text: "inovasi", value: 39},
    {text: "data", value: 36}, {text: "AI", value: 32}, {text: "aplikasi", value: 29},
    {text: "startup", value: 27}, {text: "internet", value: 25}, {text: "platform", value: 22},
    {text: "keamanan", value: 21}, {text: "sistem", value: 18}, {text: "layanan", value: 17},
    {text: "pengguna", value: 16}, {text: "riset", value: 15}, {text: "perangkat", value: 13},
  ],
  newsPublicPolicy: [
    {text: "regulasi", value: 54}, {text: "aturan", value: 46}, {text: "hukum", value: 39},
    {text: "kebijakan", value: 36}, {text: "undang-undang", value: 32}, {text: "publik", value: 29},
    {text: "pemerintah", value: 27}, {text: "perlindungan", value: 25}, {text: "komisi", value: 22},
    {text: "pengawasan", value: 21}, {text: "lembaga", value: 18}, {text: "masyarakat", value: 17},
    {text: "peraturan", value: 16}, {text: "nasional", value: 15}, {text: "implementasi", value: 13},
  ],
};

const topicKeys = ["newsPolitics", "newsEconomy", "newsTechnology", "newsPublicPolicy", "mediaBrand", "mediaCampaign", "mediaAudience", "mediaCompetitor"];
const days = [3, 4, 5, 6, 7, 8, 9].map((day) => Date.UTC(2026, 11, day));

export function getSentimentSamples(topic: string) {
  const topicOffset = Math.max(0, topicKeys.indexOf(topic));
  return days.map((day, dayIndex) => {
    const positive = 37 + ((topicOffset * 9 + dayIndex * 13 + 7) % 32);
    const neutral = Math.min(19 + ((topicOffset * 5 + dayIndex * 7 + 9) % 24), 100 - positive);
    return {day, positive, neutral, negative: 100 - positive - neutral};
  });
}

export function SentimentTrendChart({
  title,
  topic,
  positiveLabel,
  neutralLabel,
  negativeLabel,
}: {
  title: string;
  topic: string;
  positiveLabel: string;
  neutralLabel: string;
  negativeLabel: string;
}) {
  const locale = useLocale();
  const data = useMemo(() => {
    const formatter = new Intl.DateTimeFormat(locale === "id" ? "id-ID" : "en-US", {month: "short", day: "2-digit", timeZone: "UTC"});
    return getSentimentSamples(topic).map((sample) => ({...sample, day: formatter.format(sample.day)}));
  }, [topic, locale]);

  return (
    <div className="rounded-2xl bg-[#f7f7f8] p-4 sm:p-5">
      <h4 className="mb-3 text-sm font-semibold text-[#260b09]">{title}</h4>
      <div className="h-[190px] w-full sm:h-[220px]" role="img" aria-label={title}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{top: 8, right: 8, left: -18, bottom: 0}}>
            <CartesianGrid stroke="#e3e6eb" strokeDasharray="3 5" vertical={false} />
            <XAxis dataKey="day" tick={{fill: "#858b97", fontSize: 10}} tickLine={false} axisLine={false} dy={6} />
            <YAxis domain={[0, 100]} ticks={[0, 25, 50, 75, 100]} tick={{fill: "#858b97", fontSize: 10}} tickLine={false} axisLine={false} />
            <Tooltip cursor={{stroke: "#cbd2dc", strokeDasharray: "4 4"}} contentStyle={{border: "1px solid #e4e8ee", borderRadius: 12, boxShadow: "0 10px 28px -16px rgba(20,30,50,.4)", fontSize: 11, background: "rgba(255,255,255,.96)"}} labelStyle={{color: "#343945", fontWeight: 600, marginBottom: 5}} formatter={(value, name) => [`${value}%`, name]} />
            <Line type="monotone" dataKey="positive" name={positiveLabel} stroke={sentimentColors.positive} strokeWidth={3} dot={{r: 2.8, fill: "#fff", strokeWidth: 2}} activeDot={{r: 5.5, fill: sentimentColors.positive, stroke: "#fff", strokeWidth: 2.5}} />
            <Line type="monotone" dataKey="neutral" name={neutralLabel} stroke={sentimentColors.neutral} strokeWidth={3} dot={{r: 2.8, fill: "#fff", strokeWidth: 2}} activeDot={{r: 5.5, fill: sentimentColors.neutral, stroke: "#fff", strokeWidth: 2.5}} />
            <Line type="monotone" dataKey="negative" name={negativeLabel} stroke={sentimentColors.negative} strokeWidth={3} dot={{r: 2.8, fill: "#fff", strokeWidth: 2}} activeDot={{r: 5.5, fill: sentimentColors.negative, stroke: "#fff", strokeWidth: 2.5}} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-2 text-[10px] font-medium text-content-strong sm:text-xs">
        <LegendItem color={sentimentColors.positive} label={positiveLabel} />
        <LegendItem color={sentimentColors.neutral} label={neutralLabel} />
        <LegendItem color={sentimentColors.negative} label={negativeLabel} />
      </div>
    </div>
  );
}

function LegendItem({color, label}: {color: string; label: string}) {
  return <span className="inline-flex items-center gap-1.5"><i className="size-2.5 rounded-full" style={{backgroundColor: color}} />{label}</span>;
}

type CloudWord = {text: string; value: number; x?: number; y?: number; size?: number};

export function TopicWordCloud({topic, title}: {topic: string; title: string}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [placedWords, setPlacedWords] = useState<CloudWord[]>([]);
  const words = newsCloudWords[topic] ?? newsCloudWords.newsPolitics;

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => setWidth(Math.floor(entry.contentRect.width)));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (width < 100) return;
    let cancelled = false;
    const runLayout = async () => {
      const CloudLayout = (await import("d3-cloud")).default;
      if (cancelled) return;
      let seed = Math.max(1, topicKeys.indexOf(topic) + 11);
      const random = () => {
        seed = (seed * 9301 + 49297) % 233280;
        return seed / 233280;
      };
      const layout = new CloudLayout().size([width, 200]).overflow(false).random(random);
      const placed: CloudWord[] = [];
      for (const word of words.slice().sort((a, b) => b.value - a.value)) {
        const sprite = layout.getSprite(word.text, {
          size: 15 + word.value * 0.48,
          font: "Manrope",
          fontWeight: 600,
          padding: 3,
          rotate: 0,
          datum: word,
        });
        if (!sprite) continue;
        const result = layout.place(sprite);
        if (result) placed.push({text: result.text, value: result.datum.value, x: result.x, y: result.y, size: result.size});
      }
      if (!cancelled) setPlacedWords(placed);
    };
    void runLayout();
    return () => {cancelled = true;};
  }, [topic, width, words]);

  return (
    <div className="rounded-2xl bg-white p-4 shadow-[0_4px_18px_-12px_rgba(22,21,24,.28)] sm:p-5">
      <h4 className="mb-2 text-sm font-semibold text-[#260b09]">{title}</h4>
      <div ref={containerRef} className="relative h-[200px] w-full overflow-hidden" role="img" aria-label={title}>
        {placedWords.map((word) => <span key={word.text} className="absolute whitespace-nowrap" style={{left: `calc(50% + ${word.x}px)`, top: `calc(50% + ${word.y}px)`, transform: "translate(-50%, -50%)", fontSize: word.size, color: cloudColor(word.value)}}>{word.text}</span>)}
      </div>
    </div>
  );
}

function cloudColor(value: number) {
  if (value >= 40) return "#c13b36";
  if (value >= 30) return "#e27b45";
  return "#4383bb";
}

const networkProfiles: Record<string, {subject: string; nodes: string[]}> = {
  mediaBrand: {subject: "Brand", nodes: ["Customers", "Followers", "Creators", "News", "Community", "Retail", "Reviews", "Fans", "Partners"]},
  mediaCampaign: {subject: "Campaign", nodes: ["Creators", "Audience", "Hashtags", "Media", "Community", "Events", "Reviews", "Shares", "Brand"]},
  mediaAudience: {subject: "Audience", nodes: ["Positive", "Neutral", "Concerned", "Customers", "Community", "Creators", "Topics", "Reviews", "News"]},
  mediaCompetitor: {subject: "Brand", nodes: ["Competitor A", "Competitor B", "Customers", "Media", "Creators", "Reviews", "Industry", "Community", "Topics"]},
};

function makeNetwork(topic: string, translate: (label: string) => string) {
  const profile = networkProfiles[topic] ?? networkProfiles.mediaBrand;
  const clusters = [
    {id: "topic", label: profile.subject, color: "#b72d35", size: 17, members: profile.nodes},
    {id: "audience", label: "Audience", color: "#4c82c3", size: 14, members: ["Customers", "Followers", "Fans", "Community", "Reviews", "News"]},
    {id: "creators", label: "Creators", color: "#d68452", size: 14, members: ["Influencers", "Media", "Partners", "Retail", "Events", "Hashtags"]},
  ];
  const nodes = clusters.flatMap((cluster) => [
    {id: cluster.id, label: cluster.label, color: cluster.color, size: cluster.size},
    ...cluster.members.map((label, index) => ({
      id: `${cluster.id}-${index}`,
      label,
      color: index % 3 === 0 ? "#4c82c3" : index % 3 === 1 ? "#d68452" : "#7d828c",
      size: index % 3 === 0 ? 7 : 5,
    })),
  ]);
  const links: {source: string; target: string; value: number}[] = [];
  for (const cluster of clusters) {
    cluster.members.forEach((_, index) => {
      links.push({source: cluster.id, target: `${cluster.id}-${index}`, value: 1 + (index % 2)});
      if (index > 0) links.push({source: `${cluster.id}-${index - 1}`, target: `${cluster.id}-${index}`, value: 1});
      if (index > 1 && index % 2 === 0) links.push({source: `${cluster.id}-${index - 2}`, target: `${cluster.id}-${index}`, value: 1});
    });
  }
  links.push(
    {source: "topic", target: "audience", value: 2},
    {source: "audience", target: "creators", value: 2},
    {source: "creators", target: "topic", value: 2},
    {source: "topic-0", target: "audience-0", value: 1},
    {source: "audience-3", target: "creators-2", value: 1},
    {source: "creators-4", target: "topic-6", value: 1},
  );
  return {nodes: nodes.map((node) => ({...node, label: translate(node.label)})), links};
}

export function SocialNetworkGraph({title, topic}: {title: string; topic: string}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const graphRef = useRef<ForceGraphMethods | undefined>(undefined);
  const [width, setWidth] = useState(0);
  const [pan, setPan] = useState({x: 0, y: 0});
  const zoomLevel = useRef(1);
  const t = useTranslations("home.performance");
  const graphData = useMemo(() => makeNetwork(topic, (label) => t(`nodes.${label}`)), [topic, t]);

  useEffect(() => {
    const element = wrapperRef.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => setWidth(Math.floor(entry.contentRect.width)));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const moveGraph = (x: number, y: number) => {
    setPan((current) => {
      const next = {x: current.x + x, y: current.y + y};
      graphRef.current?.centerAt(next.x, next.y, 250);
      return next;
    });
  };

  return (
    <div className="overflow-hidden rounded-[24px] border border-[#eceef2] bg-gradient-to-br from-white via-white to-[#f7f9fc] p-4 shadow-[0_12px_36px_-28px_rgba(28,39,60,.35)] sm:p-5">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div>
          <span className="mb-1.5 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[.14em] text-[#8a8f9b]"><i className="size-1.5 rounded-full bg-[#d68452]" />{t("graph.badge")}</span>
          <h4 className="text-sm font-semibold tracking-tight text-[#171923]">{title}</h4>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e9ebef] bg-white/80 px-2.5 py-1 text-[10px] font-medium text-[#777d89]"><i className="size-1.5 rounded-full bg-emerald-500" />{t("graph.groups", {count: 3})}</span>
      </div>
      <div ref={wrapperRef} className="relative h-[244px] w-full overflow-hidden rounded-[18px] border border-[#edf0f4] bg-[radial-gradient(ellipse_at_center,#ffffff_0%,#f7f9fc_72%,#f2f5f9_100%)]">
        {width > 0 && <ForceGraph2D ref={graphRef} graphData={graphData} width={width} height={244} backgroundColor="rgba(0,0,0,0)" nodeId="id" nodeLabel="label" nodeColor="color" nodeVal="size" nodeRelSize={1} linkColor={() => "rgba(124,139,160,.30)"} linkWidth="value" warmupTicks={60} cooldownTicks={90} enableNodeDrag={false} nodeCanvasObjectMode={() => "after"} nodeCanvasObject={(node, ctx, globalScale) => {
          if (node.x === undefined || node.y === undefined || !node.label) return;
          const isHub = ["topic", "audience", "creators"].includes(String(node.id));
          const fontSize = (isHub ? 10 : 8) / globalScale;
          if (isHub) {
            ctx.beginPath();
            ctx.arc(node.x, node.y, (Number(node.size) || 10) + 5, 0, Math.PI * 2);
            ctx.strokeStyle = `${node.color}35`;
            ctx.lineWidth = 1.5 / globalScale;
            ctx.stroke();
          }
          ctx.font = `${isHub ? "600 " : "500 "}${fontSize}px Inter, sans-serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillStyle = isHub ? "#303543" : "#687080";
          ctx.fillText(node.label, node.x, node.y + (isHub ? 13 : 11) / globalScale);
        }} />}
        <div className="absolute bottom-3 left-3 grid grid-cols-3 gap-1 rounded-2xl border border-white/80 bg-white/75 p-1.5 shadow-[0_8px_22px_-14px_rgba(25,35,50,.45)] backdrop-blur" role="group" aria-label={t("graph.pan")}>
          <span />
          <GraphControl label={t("graph.up")} onClick={() => moveGraph(0, -45)}>↑</GraphControl>
          <span />
          <GraphControl label={t("graph.left")} onClick={() => moveGraph(-45, 0)}>←</GraphControl>
          <GraphControl label={t("graph.reset")} onClick={() => {setPan({x: 0, y: 0}); zoomLevel.current = 1; graphRef.current?.centerAt(0, 0, 250); graphRef.current?.zoom(1, 250);}}>•</GraphControl>
          <GraphControl label={t("graph.right")} onClick={() => moveGraph(45, 0)}>→</GraphControl>
          <span />
          <GraphControl label={t("graph.down")} onClick={() => moveGraph(0, 45)}>↓</GraphControl>
          <span />
        </div>
        <div className="absolute bottom-3 right-3 flex flex-col gap-1 rounded-2xl border border-white/80 bg-white/75 p-1.5 shadow-[0_8px_22px_-14px_rgba(25,35,50,.45)] backdrop-blur" role="group" aria-label={t("graph.zoom")}>
          <GraphControl label={t("graph.zoomIn")} onClick={() => {zoomLevel.current = Math.min(20, zoomLevel.current * 1.6); graphRef.current?.zoom(zoomLevel.current, 250);}}>+</GraphControl>
          <GraphControl label={t("graph.zoomOut")} onClick={() => {zoomLevel.current = Math.max(0.35, zoomLevel.current / 1.6); graphRef.current?.zoom(zoomLevel.current, 250);}}>−</GraphControl>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-1 text-[10px] font-medium text-content-muted">
        <LegendItem color="#b72d35" label={t("graph.topic")} />
        <LegendItem color="#4c82c3" label={t("graph.audience")} />
        <LegendItem color="#d68452" label={t("graph.creator")} />
      </div>
    </div>
  );
}

function GraphControl({label, onClick, children}: {label: string; onClick: () => void; children: React.ReactNode}) {
  return <button type="button" aria-label={label} title={label} onClick={onClick} className="flex size-7 items-center justify-center rounded-xl border border-[#e8edf2] bg-white text-sm leading-none text-[#556273] shadow-[0_2px_7px_-5px_rgba(25,35,50,.4)] transition hover:border-[#c9d2dc] hover:bg-[#f7f9fb] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#397bd1]">{children}</button>;
}

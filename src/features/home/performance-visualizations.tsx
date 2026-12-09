"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";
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
const days = ["Dec 03", "Dec 04", "Dec 05", "Dec 06", "Dec 07", "Dec 08", "Dec 09"];

export function getSentimentSamples(topic: string) {
  const topicOffset = Math.max(0, topicKeys.indexOf(topic));
  return days.map((day, dayIndex) => {
    const positive = 37 + ((topicOffset * 9 + dayIndex * 13 + 7) % 32);
    const neutral = 19 + ((topicOffset * 5 + dayIndex * 7 + 9) % 24);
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
  const data = useMemo(() => getSentimentSamples(topic), [topic]);

  return (
    <div className="rounded-2xl bg-[#f7f7f8] p-4 sm:p-5">
      <h4 className="mb-3 text-sm font-semibold text-[#260b09]">{title}</h4>
      <div className="h-[190px] w-full sm:h-[220px]" role="img" aria-label={title}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{top: 8, right: 6, left: -18, bottom: 0}}>
            <CartesianGrid stroke="#e6e6e8" strokeDasharray="3 4" vertical={false} />
            <XAxis dataKey="day" tick={{fill: "#8a8c92", fontSize: 10}} tickLine={false} axisLine={false} />
            <YAxis domain={[0, 100]} ticks={[0, 25, 50, 75, 100]} tick={{fill: "#8a8c92", fontSize: 10}} tickLine={false} axisLine={false} />
            <Tooltip contentStyle={{border: "1px solid #ececef", borderRadius: 12, fontSize: 12}} />
            <Line type="monotone" dataKey="positive" name={positiveLabel} stroke={sentimentColors.positive} strokeWidth={2.5} dot={{r: 3}} activeDot={{r: 5}} />
            <Line type="monotone" dataKey="neutral" name={neutralLabel} stroke={sentimentColors.neutral} strokeWidth={2.5} dot={{r: 3}} activeDot={{r: 5}} />
            <Line type="monotone" dataKey="negative" name={negativeLabel} stroke={sentimentColors.negative} strokeWidth={2.5} dot={{r: 3}} activeDot={{r: 5}} />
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

function makeNetwork(topic: string) {
  const profile = networkProfiles[topic] ?? networkProfiles.mediaBrand;
  const nodes = [{id: "subject", label: profile.subject, color: "#b72d35", size: 16}, ...profile.nodes.map((label, index) => ({id: `node-${index}`, label, color: index % 3 === 0 ? "#4c82c3" : index % 3 === 1 ? "#d68452" : "#7d828c", size: index % 4 === 0 ? 7 : 4}))];
  const links = profile.nodes.map((_, index) => ({source: "subject", target: `node-${index}`, value: 1 + (index % 3)}));
  for (let index = 0; index < profile.nodes.length - 2; index += 3) links.push({source: `node-${index}`, target: `node-${index + 2}`, value: 1});
  return {nodes, links};
}

export function SocialNetworkGraph({title, topic}: {title: string; topic: string}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const graphData = useMemo(() => makeNetwork(topic), [topic]);

  useEffect(() => {
    const element = wrapperRef.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => setWidth(Math.floor(entry.contentRect.width)));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="rounded-2xl bg-white p-4 shadow-[0_4px_18px_-12px_rgba(22,21,24,.28)] sm:p-5">
      <h4 className="mb-2 text-sm font-semibold text-[#260b09]">{title}</h4>
      <div ref={wrapperRef} className="h-[220px] w-full overflow-hidden rounded-xl bg-[#fcfcfd]">
        {width > 0 && <ForceGraph2D graphData={graphData} width={width} height={220} backgroundColor="#fcfcfd" nodeId="id" nodeLabel="label" nodeColor="color" nodeVal="size" nodeRelSize={1} linkColor={() => "#d8dbe1"} linkWidth="value" warmupTicks={40} cooldownTicks={70} enableNodeDrag={false} nodeCanvasObjectMode={() => "after"} nodeCanvasObject={(node, ctx, globalScale) => {
          if (node.x === undefined || node.y === undefined || !node.label) return;
          const fontSize = (node.id === "subject" ? 11 : 9) / globalScale;
          ctx.font = `${node.id === "subject" ? "600 " : "500 "}${fontSize}px Inter, sans-serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillStyle = "#37343a";
          ctx.fillText(node.label, node.x, node.y + 13 / globalScale);
        }} />}
      </div>
      <div className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-1 text-[10px] text-content-muted">
        <LegendItem color="#b72d35" label="Topic" />
        <LegendItem color="#4c82c3" label="Audience" />
        <LegendItem color="#d68452" label="Creator / media" />
      </div>
    </div>
  );
}

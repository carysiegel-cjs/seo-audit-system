"use client";

import { useState } from "react";
import { PromptGenerator } from "./PromptGenerator";
import { PromptCard } from "./PromptCard";
import { ExecutionTimeline } from "./ExecutionTimeline";
import {
  Search,
  Tags,
  Star,
  MessageSquare,
  FileText,
  ListChecks,
  Type,
  Camera,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/Button";

export interface BusinessInfo {
  businessName: string;
  website: string;
  gbpUrl: string;
  serviceAreas: string;
  keywords: string;
  competitors: string;
  services: string;
}

const prompts = [
  {
    id: 1,
    title: "GBP Category Audit",
    icon: Search,
    color: "from-blue-500 to-blue-600",
    tagline: "If your categories are wrong, nothing else matters.",
    description:
      "Your GBP has a primary category and secondary categories. Most business owners picked their primary category when they created their listing years ago and never touched it again. Meanwhile competitors have added secondary categories that directly control which searches trigger your listing in the map pack.",
    whyItMatters:
      "Adding one secondary category can make you show up for a whole new set of searches the next week. When you map categories against map pack rankings you start seeing patterns — like every business ranking for \"emergency plumber\" also has \"water damage restoration\" as a secondary category.",
    generatePrompt: (info: BusinessInfo) => {
      const kws = info.keywords.split(",").map((k) => k.trim()).filter(Boolean);
      const city = info.serviceAreas.split(",")[0]?.trim() || "[city]";
      return `Open Chrome and go to Google Maps. Search '[service] in ${city}' for these 3 keywords: ${kws.slice(0, 3).join(", ") || "[keyword1], [keyword2], [keyword3]"}. For each search, note which of my competitors show up in the Map Pack. Then open each competitor's GBP listing and extract their primary category and all secondary categories. Put everything in a spreadsheet. One tab per keyword. Columns: business name, primary category, secondary categories, star rating, review count, ranking position. Highlight any categories my competitors have that I'm missing from my GBP.${info.gbpUrl ? `\n\nMy GBP: ${info.gbpUrl}` : ""}${info.competitors ? `\nCompetitors: ${info.competitors}` : ""}`;
    },
  },
  {
    id: 2,
    title: "GBP Attributes Audit",
    icon: Tags,
    color: "from-purple-500 to-purple-600",
    tagline: "Your competitors have attributes you don't. Guaranteed.",
    description:
      "Attributes are the little tags on your profile — \"veteran-owned,\" \"free estimates,\" \"24/7 availability.\" Google uses these to match searchers with businesses. Someone searches \"24 hour plumber near me\" — Google looks at which GBP listings have the 24/7 attribute.",
    whyItMatters:
      "Attributes are a two-for-one play. They help you rank for more specific searches AND they increase click-through rate because those little tags build trust before someone even clicks your listing. If all three top competitors have \"free estimates\" and you don't — that's not optional. That's table stakes.",
    generatePrompt: (info: BusinessInfo) => {
      const compUrls = info.competitors.split(",").map((c) => c.trim()).filter(Boolean);
      return `Open Chrome and go to my Google Business Profile at ${info.gbpUrl || "[my GBP URL]"} and these competitors: ${compUrls.length ? compUrls.join(", ") : "[URL1], [URL2], [URL3]"}. For each listing, extract every visible attribute and tag — things like 'veteran-owned,' 'free estimates,' 'offers online appointments,' 'wheelchair accessible,' '24/7 availability,' and any others shown. Put everything in a spreadsheet. Columns: attribute name, my listing (yes/no), ${compUrls.map((_, i) => `competitor ${i + 1} (yes/no)`).join(", ") || "competitor 1 (yes/no), competitor 2 (yes/no), competitor 3 (yes/no)"}. Highlight every attribute my competitors have that I'm missing. Then list any attributes that ALL top competitors share — those are the baseline requirements for ranking in this market.`;
    },
  },
  {
    id: 3,
    title: "Competitor Review Teardown",
    icon: Star,
    color: "from-amber-500 to-orange-500",
    tagline: "Star rating tells you almost nothing. Review velocity is everything.",
    description:
      "A business with 200 reviews that got 180 of them two years ago is weaker than a business with 90 reviews getting 15 a month. Google tracks review velocity. You should too.",
    whyItMatters:
      "The output tells you exactly how many reviews per month you need to catch the top competitor and how long it will take. But the deeper insight is what customers mention in reviews — services, neighborhoods. \"Great furnace install in Highland Park\" is doing SEO work for that competitor whether they know it or not.",
    generatePrompt: (info: BusinessInfo) => {
      const compUrls = info.competitors.split(",").map((c) => c.trim()).filter(Boolean);
      return `Open Chrome and go to these competitor GBP listings: ${compUrls.length ? compUrls.join(", ") : "[URL1], [URL2], [URL3]"}. For each competitor, read their last 50 reviews. Extract: total review count, average rating, how many reviews in the last 30/60/90 days, the most mentioned services in reviews, the most mentioned neighborhoods or cities, and any recurring complaints. Then compare their review velocity to mine at ${info.gbpUrl || "[my GBP URL]"}. Output a spreadsheet with all this data and a separate tab that says exactly how many reviews per month I need to catch the top competitor and how long it will take.`;
    },
  },
  {
    id: 4,
    title: "Review Response Strategy",
    icon: MessageSquare,
    color: "from-green-500 to-emerald-600",
    tagline: "Your review responses are free real estate for keywords.",
    description:
      "Google has confirmed that responding to reviews improves local ranking. But most businesses either don't respond at all or paste the same \"thanks for your review!\" on everything. Your review responses are free real estate for keywords and service mentions.",
    whyItMatters:
      "10 reviews a month, each response mentioning your service and city — that's 120 pieces of keyword-rich content on your GBP per year that you didn't have before. The template system means you respond to any review in under a minute.",
    generatePrompt: (info: BusinessInfo) => {
      const compUrls = info.competitors.split(",").map((c) => c.trim()).filter(Boolean);
      return `Open Chrome and go to my GBP listing at ${info.gbpUrl || "[my GBP URL]"} and these competitors: ${compUrls.length ? compUrls.join(", ") : "[URL1], [URL2], [URL3]"}. For each listing, analyze the last 30 review responses from the business owner. Note: how many reviews have responses vs no response, average response time, whether responses mention specific services or locations, response length and tone, and how negative reviews are handled. Put this in a spreadsheet comparing my response strategy vs competitors. Then write me a review response template system: one template for 5-star reviews that naturally includes service + location keywords, one for 4-star reviews, one for 3-star reviews, and one for 1-2 star reviews that's professional and defuses negativity. Each template should have 3 variations so my responses don't look robotic.${info.services ? `\n\nMy services: ${info.services}` : ""}${info.serviceAreas ? `\nService areas: ${info.serviceAreas}` : ""}`;
    },
  },
  {
    id: 5,
    title: "GBP Posts Strategy",
    icon: FileText,
    color: "from-cyan-500 to-teal-500",
    tagline: "The most underused feature on the platform. Your advantage.",
    description:
      "GBP posts show up directly on your listing, expire after 7 days, and posting consistently signals to Google that your business is active. Active businesses get preferred placement. Your competitors probably aren't posting.",
    whyItMatters:
      "Consistent posting immediately sets you apart. The real play is neighborhood-specific content. Every time you publish a post mentioning a completed job in a specific neighborhood, you're building location relevance that's extremely hard to replicate.",
    generatePrompt: (info: BusinessInfo) => {
      const compUrls = info.competitors.split(",").map((c) => c.trim()).filter(Boolean);
      const areas = info.serviceAreas.split(",").map((a) => a.trim()).filter(Boolean);
      const kws = info.keywords.split(",").map((k) => k.trim()).filter(Boolean);
      return `Open Chrome and go to my GBP listing at ${info.gbpUrl || "[my GBP URL]"} and these competitors: ${compUrls.length ? compUrls.join(", ") : "[URL1], [URL2], [URL3]"}. For each listing, check their GBP posts section. Note: how many posts in the last 90 days, what type of posts, whether posts include images and CTAs, what topics they cover, and how often they post. Put this in a spreadsheet. Then build me an 8-week GBP posting calendar. I want 2-3 posts per week covering: seasonal service promotions, before-and-after project showcases, neighborhood-specific content mentioning areas we serve (${areas.length ? areas.slice(0, 3).join(", ") : "[area1], [area2], [area3]"}), review highlights, and team spotlights. Each post should naturally include at least one target keyword from this list: ${kws.length ? kws.slice(0, 3).join(", ") : "[keyword1], [keyword2], [keyword3]"}. Write the first 4 weeks of posts for me — full copy and image suggestions.`;
    },
  },
  {
    id: 6,
    title: "Services Section Optimization",
    icon: ListChecks,
    color: "from-rose-500 to-pink-600",
    tagline: "Prime keyword real estate that almost nobody optimizes.",
    description:
      "Google gives you an entire section to list your services with descriptions. Most businesses leave it blank or add services with no descriptions. That's like having a landing page with just a title and no content.",
    whyItMatters:
      "Your services section is one of the only places on your GBP where you control the text. The cross-reference against your website catches businesses that add new services to their site but forget to update their GBP — making them invisible for those searches in the map pack.",
    generatePrompt: (info: BusinessInfo) => {
      const compUrls = info.competitors.split(",").map((c) => c.trim()).filter(Boolean);
      const services = info.services.split(",").map((s) => s.trim()).filter(Boolean);
      const areas = info.serviceAreas.split(",").map((a) => a.trim()).filter(Boolean);
      return `Open Chrome and go to my GBP listing at ${info.gbpUrl || "[my GBP URL]"} and these competitors: ${compUrls.length ? compUrls.join(", ") : "[URL1], [URL2], [URL3]"}. For each listing, check the services section. Extract: every service listed, whether it has a description, how detailed the descriptions are, and any service categories or groupings. Put this in a spreadsheet comparing my services section vs competitors. Then audit my current services section against my website ${info.website || "[URL]"} and find any services on my site that aren't listed on my GBP. Finally, write optimized descriptions for all my services. Each description should be 2-3 sentences, naturally include target keywords, mention specific service areas where relevant, and include a benefit statement. Here are my core services: ${services.length ? services.join(", ") : "[service1], [service2], [service3]"} and service areas: ${areas.length ? areas.join(", ") : "[area1], [area2], [area3]"}.`;
    },
  },
  {
    id: 7,
    title: "GBP Description Optimization",
    icon: Type,
    color: "from-indigo-500 to-violet-600",
    tagline: "750 characters of prime real estate. Don't waste it.",
    description:
      "Your description needs to do three things: include your primary keywords naturally, mention your core service areas, and convince someone to choose you over five other businesses on the screen. Most businesses waste this space.",
    whyItMatters:
      "Having 3 versions lets you test. Run version 1 for 30 days. Check impressions and calls. Try version 2. Treating your description as a testable asset gives you a compounding edge over competitors who write one description and forget it.",
    generatePrompt: (info: BusinessInfo) => {
      const compUrls = info.competitors.split(",").map((c) => c.trim()).filter(Boolean);
      const kws = info.keywords.split(",").map((k) => k.trim()).filter(Boolean);
      const areas = info.serviceAreas.split(",").map((a) => a.trim()).filter(Boolean);
      return `Open Chrome and go to my GBP listing at ${info.gbpUrl || "[my GBP URL]"} and these competitors: ${compUrls.length ? compUrls.join(", ") : "[URL1], [URL2], [URL3]"}. Extract each business's full GBP description. Put them in a spreadsheet with columns: business name, full description text, character count, keywords mentioned, service areas mentioned, unique selling points mentioned, and CTA included. Then analyze what top-ranking competitors emphasize vs what I'm saying. Identify the gaps. Finally, write me 3 versions of an optimized GBP description (max 750 characters each). Version 1: keyword-focused for maximum ranking signal. Version 2: conversion-focused for maximum calls. Version 3: balanced approach. All three must include these keywords: ${kws.length ? kws.join(", ") : "[keyword1], [keyword2], [keyword3]"} and these service areas: ${areas.length ? areas.join(", ") : "[area1], [area2], [area3]"}. Make them sound human, not robotic.`;
    },
  },
  {
    id: 8,
    title: "GBP Photo Audit",
    icon: Camera,
    color: "from-sky-500 to-blue-600",
    tagline: "42% more direction requests. 35% more click-throughs.",
    description:
      "Google has said that businesses with photos get 42% more requests for directions and 35% more click-throughs. But it's not just about having photos — it's about the right photos uploaded consistently.",
    whyItMatters:
      "Consistency beats volume. Uploading 50 photos in one day then nothing for 6 months tells Google you're not active. Uploading 3-5 quality photos every week tells Google your business is alive and thriving. The type of photos matters — before-and-afters show competence, team photos build trust, trucks in neighborhoods signal service areas.",
    generatePrompt: (info: BusinessInfo) => {
      const compUrls = info.competitors.split(",").map((c) => c.trim()).filter(Boolean);
      return `Open Chrome and go to my GBP listing at ${info.gbpUrl || "[my GBP URL]"} and these competitors: ${compUrls.length ? compUrls.join(", ") : "[URL1], [URL2], [URL3]"}. For each listing, count: total photos, photos uploaded in the last 90 days, types of photos (team, jobs, before-after, office, trucks, equipment), and whether any look like stock photos. Put this in a spreadsheet comparing me vs each competitor. Then give me a specific 8-week photo upload plan for my GBP. Tell me exactly how many photos per week and what type to shoot. Focus on before-afters, team on job sites, trucks in neighborhoods we serve, and close-ups of completed installs. No generic office photos.`;
    },
  },
];

export function SEOSystemContent() {
  const [businessInfo, setBusinessInfo] = useState<BusinessInfo | null>(null);
  const [showGenerator, setShowGenerator] = useState(true);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0f2240] via-[#162d50] to-[#1a3a5c] py-20 sm:py-28">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDE4YzEgMCAyIDEgMiAydjEyYzAgMS0xIDItMiAySDI0Yy0xIDAtMi0xLTItMlYyMGMwLTEgMS0yIDItMmgxMnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-40" />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70 backdrop-blur-sm">
            <span className="inline-block h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
            8-Part Prompt System for Claude
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            The Local SEO Audit System That Replaced{" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              30 Hours of Work
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/60">
            14 years of local SEO distilled into 8 prompts. Audit your entire Google presence,
            find every gap your competitors are exploiting, and get a ranked execution plan.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a href="#generator">
              <Button variant="accent" size="lg" className="text-base">
                Generate Your Custom Prompts
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </a>
            <a
              href="https://x.com/bloggersarvesh/status/2030636384156086564"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-white/80"
            >
              Original thread by @bloggersarvesh
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-b border-gray-200 bg-gray-50">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 px-4 py-8 sm:grid-cols-4 sm:px-6">
          {[
            { value: "8", label: "Audit Prompts" },
            { value: "30+", label: "Hours Saved/Month" },
            { value: "5", label: "Week Implementation" },
            { value: "90", label: "Days to Results" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
              <p className="mt-1 text-sm text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Prompt Generator */}
      <section id="generator" className="scroll-mt-20 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              Generate Your Custom Prompts
            </h2>
            <p className="mt-3 text-gray-500">
              Enter your business details once. Get all 8 prompts customized and ready to paste into Claude.
            </p>
          </div>
          <div className="mt-10">
            {showGenerator ? (
              <PromptGenerator
                onGenerate={(info) => {
                  setBusinessInfo(info);
                  setShowGenerator(false);
                }}
              />
            ) : (
              <div className="rounded-xl border border-blue-200 bg-blue-50 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-900">
                      Prompts customized for: {businessInfo?.businessName}
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      Scroll down to see all 8 prompts with your business details filled in.
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowGenerator(true)}
                  >
                    Edit Details
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* The 8 Prompts */}
      <section className="bg-gray-50 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              The 8-Prompt Stack
            </h2>
            <p className="mt-3 text-gray-500">
              Each prompt does something that used to take hours. Run the full stack for a complete picture.
            </p>
          </div>
          <div className="mt-12 space-y-6">
            {prompts.map((prompt) => (
              <PromptCard
                key={prompt.id}
                prompt={prompt}
                businessInfo={businessInfo}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Execution Timeline */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              The 5-Week Execution Plan
            </h2>
            <p className="mt-3 text-gray-500">
              Don&apos;t run all 8 at once. Follow this order for maximum impact.
            </p>
          </div>
          <div className="mt-12">
            <ExecutionTimeline />
          </div>
        </div>
      </section>

      {/* What Stays Human */}
      <section className="bg-gradient-to-br from-[#0f2240] to-[#1a3a5c] py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            What Stays Human
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/60">
            Claude does the research in minutes. You make the decisions that matter. Knowing which keywords
            actually bring in revenue. Understanding your local market. Reading between the lines of competitor data.
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-white/60">
            This system eliminates every excuse for not doing the work. &quot;I don&apos;t have time to
            analyze competitors.&quot; Done. &quot;I don&apos;t know what categories to add.&quot; Done.
            &quot;I don&apos;t know what to post.&quot; Done.
          </p>
          <p className="mt-8 text-sm text-white/40">
            Based on the original system by{" "}
            <a
              href="https://x.com/bloggersarvesh/status/2030636384156086564"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 underline underline-offset-2 transition-colors hover:text-blue-300"
            >
              @bloggersarvesh
            </a>{" "}
            — 14 years of local SEO expertise
          </p>
        </div>
      </section>
    </div>
  );
}

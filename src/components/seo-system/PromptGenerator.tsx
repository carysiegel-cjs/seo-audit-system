"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import type { BusinessInfo } from "./SEOSystemContent";
import { ArrowRight, Building2 } from "lucide-react";

interface Props {
  onGenerate: (info: BusinessInfo) => void;
}

export function PromptGenerator({ onGenerate }: Props) {
  const [info, setInfo] = useState<BusinessInfo>({
    businessName: "",
    website: "",
    gbpUrl: "",
    serviceAreas: "",
    keywords: "",
    competitors: "",
    services: "",
  });

  const update = (field: keyof BusinessInfo, value: string) => {
    setInfo((prev) => ({ ...prev, [field]: value }));
  };

  const canGenerate = info.businessName.trim().length > 0;

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50">
          <Building2 className="h-5 w-5 text-blue-600" />
        </div>
        <div>
          <h3 className="font-semibold text-gray-900">Your Business Details</h3>
          <p className="text-sm text-gray-500">
            Fill in what you can — prompts auto-fill with placeholders for anything you skip.
          </p>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-sm font-medium text-gray-900">
            Business Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={info.businessName}
            onChange={(e) => update("businessName", e.target.value)}
            placeholder="Acme Plumbing & HVAC"
            className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-900 outline-none transition-colors placeholder:text-gray-400 focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-900">
            Website URL
          </label>
          <input
            type="url"
            value={info.website}
            onChange={(e) => update("website", e.target.value)}
            placeholder="https://acmeplumbing.com"
            className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-900 outline-none transition-colors placeholder:text-gray-400 focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-900">
            Google Business Profile URL
          </label>
          <input
            type="url"
            value={info.gbpUrl}
            onChange={(e) => update("gbpUrl", e.target.value)}
            placeholder="https://maps.google.com/..."
            className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-900 outline-none transition-colors placeholder:text-gray-400 focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-900">
            Service Areas
          </label>
          <input
            type="text"
            value={info.serviceAreas}
            onChange={(e) => update("serviceAreas", e.target.value)}
            placeholder="Austin, Round Rock, Cedar Park"
            className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-900 outline-none transition-colors placeholder:text-gray-400 focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
          />
          <p className="mt-1 text-xs text-gray-400">Comma-separated</p>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-900">
            Target Keywords
          </label>
          <input
            type="text"
            value={info.keywords}
            onChange={(e) => update("keywords", e.target.value)}
            placeholder="emergency plumber, AC repair, water heater"
            className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-900 outline-none transition-colors placeholder:text-gray-400 focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
          />
          <p className="mt-1 text-xs text-gray-400">Comma-separated</p>
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-sm font-medium text-gray-900">
            Core Services
          </label>
          <input
            type="text"
            value={info.services}
            onChange={(e) => update("services", e.target.value)}
            placeholder="drain cleaning, water heater installation, AC maintenance"
            className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-900 outline-none transition-colors placeholder:text-gray-400 focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
          />
          <p className="mt-1 text-xs text-gray-400">Comma-separated</p>
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-sm font-medium text-gray-900">
            Competitor GBP URLs
          </label>
          <textarea
            value={info.competitors}
            onChange={(e) => update("competitors", e.target.value)}
            placeholder="https://maps.google.com/competitor1, https://maps.google.com/competitor2"
            rows={3}
            className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-900 outline-none transition-colors placeholder:text-gray-400 focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
          />
          <p className="mt-1 text-xs text-gray-400">Comma-separated GBP URLs of your top competitors</p>
        </div>
      </div>

      <div className="mt-6 flex justify-end">
        <Button
          variant="accent"
          size="lg"
          disabled={!canGenerate}
          onClick={() => onGenerate(info)}
          className="text-base"
        >
          Generate All 8 Prompts
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

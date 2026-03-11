"use client";

import { useState } from "react";
import { ChevronDown, Copy, Check, type LucideIcon } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { BusinessInfo } from "./SEOSystemContent";

interface Prompt {
  id: number;
  title: string;
  icon: LucideIcon;
  color: string;
  tagline: string;
  description: string;
  whyItMatters: string;
  generatePrompt: (info: BusinessInfo) => string;
}

interface Props {
  prompt: Prompt;
  businessInfo: BusinessInfo | null;
}

const defaultInfo: BusinessInfo = {
  businessName: "",
  website: "",
  gbpUrl: "",
  serviceAreas: "",
  keywords: "",
  competitors: "",
  services: "",
};

export function PromptCard({ prompt, businessInfo }: Props) {
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);
  const Icon = prompt.icon;

  const generatedPrompt = prompt.generatePrompt(businessInfo || defaultInfo);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generatedPrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = generatedPrompt;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex w-full items-center gap-4 p-5 text-left sm:p-6"
      >
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${prompt.color} shadow-sm`}
        >
          <Icon className="h-5 w-5 text-white" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-blue-600">
              PROMPT {prompt.id}
            </span>
          </div>
          <h3 className="font-semibold text-gray-900">{prompt.title}</h3>
          <p className="mt-0.5 text-sm text-gray-500">{prompt.tagline}</p>
        </div>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-gray-400 transition-transform duration-200 ${
            expanded ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="border-t border-gray-200 px-5 pb-6 pt-5 sm:px-6">
              <p className="text-sm leading-relaxed text-gray-600">
                {prompt.description}
              </p>

              <div className="mt-5">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                    The Prompt
                  </p>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      copyToClipboard();
                    }}
                    className="inline-flex items-center gap-1.5 rounded-md border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-500 transition-colors hover:border-blue-600 hover:text-blue-600"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-green-500" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy Prompt
                      </>
                    )}
                  </button>
                </div>
                <div className="mt-3 rounded-lg border border-gray-200 bg-[#1a1a2e] p-4">
                  <pre className="whitespace-pre-wrap text-sm leading-relaxed text-gray-300">
                    {generatedPrompt}
                  </pre>
                </div>
                {businessInfo && (
                  <p className="mt-2 text-xs text-blue-600">
                    Customized for {businessInfo.businessName}
                  </p>
                )}
              </div>

              <div className="mt-5 rounded-lg border border-amber-200/50 bg-amber-50 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
                  Why This Matters
                </p>
                <p className="mt-2 text-sm leading-relaxed text-amber-900/80">
                  {prompt.whyItMatters}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

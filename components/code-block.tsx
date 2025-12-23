"use client";

import { useState, useEffect } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus, vs } from "react-syntax-highlighter/dist/esm/styles/prism";
import { Check, Copy } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface CodeBlockProps {
  code: string;
  language: string;
  filename?: string;
  showLineNumbers?: boolean;
}

export function CodeBlock({
  code,
  language,
  filename,
  showLineNumbers = false,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Determine if we should use dark mode styles
  // Default to dark if not mounted to prevent flash or match server
  const isDark = mounted ? (theme === "dark" || resolvedTheme === "dark") : true;

  return (
    <div className="relative group rounded-xl overflow-hidden border border-border/50 bg-card shadow-xl dark:shadow-2xl my-6 transition-all duration-300">
      {/* Header (macOS window title bar) */}
      <div className={`flex items-center justify-between px-4 py-1 backdrop-blur-md border-b border-border/40 ${isDark ? 'bg-[#252525] text-gray-400' : 'bg-[#f5f5f5] border-t border-gray-100'}`}>

        {/* Traffic Lights */}
        {/* <div className="flex items-center gap-2 w-20">
          <div className="h-3 w-3 rounded-full bg-[#FF5F56] border border-[#E0443E]/50 opacity-50"></div>
          <div className="h-3 w-3 rounded-full bg-[#FFBD2E] border border-[#DEA123]/50 opacity-50"></div>
          <div className="h-3 w-3 rounded-full bg-[#27C93F] border border-[#1AAB29]/50 opacity-50"></div>
        </div> */}
        {/* Title / Filename */}
        <div className="flex-1 text-center">
          {filename ? (
            <span className="text-xs font-semibold text-muted-foreground font-sans tracking-wide">
              {filename}
            </span>
          ) : (
            <span className="text-xs font-medium font-sans">
              {language}
            </span>
          )}
        </div>

        {/* Copy Button & Language */}
        <div className="flex items-center gap-2 w-20 justify-end">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleCopy}
              className="h-6 w-6 hover:bg-background/80 rounded-md"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-green-500" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-muted-foreground" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Code Area */}
      <div className={`relative transition-colors duration-300 ${isDark ? 'bg-[#111]' : 'bg-[#ffffff] border-t border-gray-100'}`}>
        {/* Language Badge (Overlay) */}
        <div className="absolute top-2 right-4 pointer-events-none">
          <span className="text-[10px] font-mono text-muted-foreground/30 uppercase tracking-wider">
            {language}
          </span>
        </div>

        <SyntaxHighlighter
          language={language}
          style={isDark ? vscDarkPlus : vs}
          showLineNumbers={showLineNumbers}
          customStyle={{
            margin: 0,
            padding: "1.5rem",
            background: "transparent",
            fontSize: "0.9rem",
            lineHeight: "1.6",
            border: "none",
          }}
          codeTagProps={{
            style: {
              fontFamily: 'Menlo, Monaco, Consolas, "Courier New", monospace',
            },
          }}
        >
          {code}
        </SyntaxHighlighter>
      </div>
    </div >
  );
}

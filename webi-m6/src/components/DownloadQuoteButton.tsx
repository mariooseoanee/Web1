'use client';

import { useState } from 'react';
import { buildQuoteText } from '@/lib/chassisData';
import type { BuildConfig } from '@/types/chassis';

interface DownloadQuoteButtonProps {
  title: string;
  config: BuildConfig;
  author?: string;
  filename?: string;
}

export function DownloadQuoteButton({
  title,
  config,
  author,
  filename = 'CHASSIS-01-Ficha-Montaje.txt',
}: DownloadQuoteButtonProps) {
  const [downloaded, setDownloaded] = useState(false);

  function handleDownload() {
    const content = buildQuoteText(title, config, author);
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);

    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 3000);
  }

  return (
    <button
      type="button"
      onClick={handleDownload}
      className="inline-flex cursor-pointer items-center justify-center rounded-[2px] border border-studio-line bg-studio-panel px-4 py-2.5 font-mono text-xs font-medium text-studio-ink transition-colors duration-150 hover:border-studio-ink dark:border-stealth-line dark:bg-stealth-panel dark:text-stealth-ink dark:hover:border-stealth-ink"
    >
      {downloaded ? 'Ficha descargada ✓' : 'Descargar ficha (.txt)'}
    </button>
  );
}

'use client'

import { useEffect, useState } from "react";

type MetabaseEmbedProps = {
  query?: string;
  dashboardId?: number | string;
};

const METABASE_INSTANCE_URL = process.env.NEXT_PUBLIC_METABASE_URL || "http://localhost:3001";

export default function MetabaseEmbed({
  query,
  dashboardId = process.env.NEXT_PUBLIC_METABASE_DASHBOARD_ID || "33",
}: MetabaseEmbedProps) {
  const [token, setToken] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Load Metabase embed script
    const script = document.createElement("script");
    script.src = `${METABASE_INSTANCE_URL}/app/embed.js`;
    script.defer = true;
    script.async = true;
    document.body.appendChild(script);

    // Set Metabase config
    (window as any).metabaseConfig = {
      theme: {
        preset: "light",
      },
      isGuest: true,
      instanceUrl: METABASE_INSTANCE_URL,
    };
  }, []);

  useEffect(() => {
    async function fetchToken() {
      try {
        const response = await fetch("/api/metabase/token");
        const payload = await response.json();

        if (!response.ok || !payload.token) {
          throw new Error(payload.error || "Gagal mengambil token Metabase");
        }

        setToken(payload.token);
      } catch (err) {
        setError(err instanceof Error ? err.message : String(err));
      }
    }

    fetchToken();
  }, []);

  if (error) {
    return (
      <div className="rounded-xl bg-white p-6 shadow-[0_8px_24px_rgba(15,23,42,0.06)] ring-1 ring-slate-200/80">
        <div className="text-sm font-semibold text-slate-800">
          Metabase embed error
        </div>
        <p className="mt-2 text-sm text-slate-500">{error}</p>
      </div>
    );
  }

  if (!token) {
    return (
      <div className="rounded-xl bg-white p-6 shadow-[0_8px_24px_rgba(15,23,42,0.06)] ring-1 ring-slate-200/80">
        <div className="text-sm font-semibold text-slate-800">Memuat dashboard...</div>
      </div>
    );
  }

  return (
    <div className="min-h-[680px] rounded-xl bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.06)] ring-1 ring-slate-200/80">
      {query && (
        <div className="mb-4 rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
          Query: <span className="font-medium text-slate-700">{query}</span>
        </div>
      )}
      {/* Metabase Dashboard Element */}
      <div dangerouslySetInnerHTML={{ __html: `<metabase-dashboard token="${token}" with-title="false" with-downloads="true"></metabase-dashboard>` }} />
    </div>
  );
}
